import fs from "fs/promises";
import path from "path";
import { highlight } from "@/lib/shiki";
import type { CodeSample } from "@/types";
import { CodeSampleBlockClient } from "./Codesampleblockclient";

interface Props {
  sample: CodeSample;
}

async function readAndHighlight(filePath: string, name: string): Promise<string> {
  try {
    const fullPath = path.join(process.cwd(), "public", filePath);
    console.log("[CodeSampleBlock] Reading:", fullPath);
    const code = await fs.readFile(fullPath, "utf-8");
    return await highlight(code, "csharp");
  } catch (err) {
    console.error("[CodeSampleBlock] Error loading", filePath, err);
    return `<pre style="padding:1rem"><code>// Could not load ${name}</code></pre>`;
  }
}

export async function CodeSampleBlock({ sample }: Props) {
  try {
    const highlightedFiles = await Promise.all(
      sample.files.map(async (file) => ({
        name: file.name,
        html: await readAndHighlight(file.path, file.name),
      }))
    );

    return (
      <CodeSampleBlockClient
        title={sample.title}
        description={sample.description}
        files={highlightedFiles}
      />
    );
  } catch (err) {
    console.error("[CodeSampleBlock] Fatal error:", err);
    return (
      <div className="border p-4">
        <p className="text-sm text-muted-foreground">Failed to load code sample: {sample.title}</p>
      </div>
    );
  }
}