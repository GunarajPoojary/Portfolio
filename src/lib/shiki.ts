import { createHighlighter } from "shiki";

let highlighterPromise: ReturnType<typeof createHighlighter> | null = null;

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      // Light theme to match the paper-and-ink design.
      themes: ["github-light"],
      langs: ["csharp", "typescript", "javascript"],
    });
  }
  return highlighterPromise;
}

export async function highlight(code: string, lang: string = "csharp"): Promise<string> {
  const highlighter = await getHighlighter();
  return highlighter.codeToHtml(code, {
    lang,
    theme: "github-light",
  });
}
