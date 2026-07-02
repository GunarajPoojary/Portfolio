"use client";

import { useState } from "react";

<<<<<<< Updated upstream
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
    <div
      className="overflow-hidden rounded-[6px]"
      style={{ background: "rgba(243,243,234,.04)" }}
    >
      <div className="flex justify-between items-center px-5 py-3 border-b border-[var(--line-dark)]">
        <span className="font-mono text-[.82rem] text-[var(--muted-light)]">{name}.cs</span>
        <button
          onClick={() => setExpanded((v) => !v)}
          className="font-label font-bold tracking-[.06em] uppercase text-[.68rem] px-3 py-1.5 rounded-[3px] bg-[var(--accent)] text-[var(--black)] transition-colors hover:bg-[var(--accent-deep)]"
        >
          {expanded ? "Collapse" : "Expand"}
        </button>
      </div>

      {expanded && (
        <div
          className="text-sm overflow-x-auto p-4"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )}
=======
interface FileEntry { name: string; html: string; }
interface Props { title: string; description?: string; files: FileEntry[]; }

function CodeFileEntry({ name, html }: FileEntry) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="border border-[var(--line-strong)]">
      <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-3">
        <span className="font-mono text-[.8rem] text-[var(--muted-light)]">{name}.cs</span>
        <button onClick={() => setExpanded((v) => !v)} className="font-label border border-[var(--line-strong)] px-3 py-1.5 text-[.66rem] tracking-[.06em] uppercase hover:bg-[var(--paper)] hover:text-[var(--black)] transition-colors">
          {expanded ? "Collapse" : "Expand"}
        </button>
      </div>
      {expanded && <div className="overflow-x-auto p-4 text-sm" dangerouslySetInnerHTML={{ __html: html }} />}
>>>>>>> Stashed changes
    </div>
  );
}

export function CodeSampleBlockClient({ title, description, files }: Props) {
  return (
<<<<<<< Updated upstream
    <div
      className="rounded-[6px] overflow-hidden"
      style={{ background: "rgba(243,243,234,.06)" }}
    >
      <div className="px-6 py-4 border-b border-[var(--line-dark)]">
        <p className="font-label font-bold text-[.95rem] text-[var(--paper)]">{title}</p>
        {description && (
          <p className="font-label text-[.78rem] text-[var(--muted-light)] mt-1">{description}</p>
        )}
      </div>

      <div className="p-4 space-y-3">
        {files.map((file) => (
          <CodeFileEntry key={file.name} {...file} />
        ))}
      </div>
    </div>
  );
}
=======
    <div className="border border-[var(--line-strong)]">
      <div className="border-b border-[var(--line)] px-6 py-4">
        <p className="font-label text-[.92rem]">{title}</p>
        {description && <p className="font-label mt-1 text-[.76rem] text-[var(--muted)]">{description}</p>}
      </div>
      <div className="space-y-3 p-4">
        {files.map((file) => <CodeFileEntry key={file.name} {...file} />)}
      </div>
    </div>
  );
}
>>>>>>> Stashed changes
