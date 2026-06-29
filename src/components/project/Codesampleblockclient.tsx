"use client";

import { useState } from "react";

interface FileEntry {
  name: string;
  html: string;
}

interface Props {
  title: string;
  description?: string;
  files: FileEntry[];
}

function CodeFileEntry({ name, html }: FileEntry) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border">
      <div className="flex justify-between items-center p-3">
        <p className="text-sm">{name}.cs</p>
        <button
          onClick={() => setExpanded((prev) => !prev)}
          className="border px-3 py-0.5 text-xs"
        >
          {expanded ? "Collapse" : "Expand"}
        </button>
      </div>

      {expanded && (
        <div
          className="text-sm overflow-x-auto border-t p-3"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )}
    </div>
  );
}

export function CodeSampleBlockClient({ title, description, files }: Props) {
  return (
    <div className="border p-4 space-y-4">
      <div className="space-y-1">
        <p className="font-semibold">{title}</p>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>

      <div className="space-y-2">
        {files.map((file) => (
          <CodeFileEntry key={file.name} name={file.name} html={file.html} />
        ))}
      </div>
    </div>
  );
}