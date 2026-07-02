"use client";

import { useState } from "react";

interface HighlightedFile {
  name: string;
  html: string;
}

interface CodeSampleBlockClientProps {
  title: string;
  description?: string;
  files: HighlightedFile[];
}

export function CodeSampleBlockClient({
  title,
  description,
  files,
}: CodeSampleBlockClientProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFile = files[activeIndex];

  return (
    <div className="border-2 border-ink">
      <div className="p-6 pb-0">
        <h3 className="text-[1.1rem]">{title}</h3>
        {description && (
          <p className="text-[0.9rem] text-muted-ink mt-1">{description}</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 px-6 pt-4">
        {files.map((file, i) => (
          <button
            key={file.name}
            type="button"
            onClick={() => setActiveIndex(i)}
            className={`font-mono text-[0.72rem] tracking-[0.04em] border-2 border-ink px-3 py-1.5 transition-colors cursor-pointer ${
              i === activeIndex
                ? "bg-ink text-paper"
                : "hover:bg-ink hover:text-paper"
            }`}
          >
            {file.name}
          </button>
        ))}
      </div>

      {activeFile && (
        <div
          className="mt-4 overflow-x-auto text-[0.8rem] [&_pre]:p-6 [&_pre]:m-0"
          dangerouslySetInnerHTML={{ __html: activeFile.html }}
        />
      )}
    </div>
  );
}
