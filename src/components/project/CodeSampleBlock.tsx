import fs from "fs/promises";
import path from "path";
import { highlight } from "@/lib/shiki";
import type { CodeSample } from "@/types";
import { CodeSampleBlockClient } from "@/components/project/CodeSampleBlockClient";

async function readAndHighlight(filePath: string, name: string): Promise<string> {
  try {
    const fullPath = path.join(process.cwd(), "public", filePath);
    const code = await fs.readFile(fullPath, "utf-8");
    return await highlight(code, "csharp");
  } catch (err) {
    console.error("[CodeSampleBlock] Error loading", filePath, err);
    return `<pre class="shiki"><code>// Could not load ${name}</code></pre>`;
  }
}

export async function CodeSampleBlock({ sample }: { sample: CodeSample }) {
  const files = await Promise.all(
    sample.files.map(async (file) => ({
      name: file.name,
      html: await readAndHighlight(file.path, file.name),
    }))
  );

  return (
    <CodeSampleBlockClient
      title={sample.title}
      description={sample.description}
      files={files}
    />
  );
}
