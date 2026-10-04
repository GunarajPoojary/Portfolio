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
    <div className="cs sk">
      <h4>{title}</h4>
      {description && <p>{description}</p>}

      {files.length > 1 && (
        <div className="filters" role="tablist" aria-label={`${title} files`}>
          {files.map((file, i) => (
            <button
              key={file.name}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              className={`f${i === activeIndex ? " on" : ""}`}
              onClick={() => setActiveIndex(i)}
            >
              {file.name}
            </button>
          ))}
        </div>
      )}

      {activeFile && (
        <div className="code sk">
          <div
            className="code-scroll"
            dangerouslySetInnerHTML={{ __html: activeFile.html }}
          />
        </div>
      )}
    </div>
  );
}
