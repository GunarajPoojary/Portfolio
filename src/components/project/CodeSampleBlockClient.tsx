"use client"

import { useState } from "react"

interface FileEntry {
  name: string
  html: string
}

interface Props {
  title: string
  description?: string
  files: FileEntry[]
}

function CodeFileEntry({ name, html }: FileEntry) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="overflow-hidden rounded-[6px]" style={{ background: "rgba(243,243,234,.04)" }}>
      <div className="flex items-center justify-between border-b border-[var(--line-dark)] px-5 py-3">
        <span className="font-mono text-[.82rem] text-[var(--muted-light)]">{name}.cs</span>
        <button
          onClick={() => setExpanded((v) => !v)}
          className="font-label rounded-[3px] bg-[var(--accent)] px-3 py-1.5 text-[.68rem] font-bold tracking-[.06em] uppercase text-[var(--black)] transition-colors hover:bg-[var(--accent-deep)]"
        >
          {expanded ? "Collapse" : "Expand"}
        </button>
      </div>

      {expanded && <div className="overflow-x-auto p-4 text-sm" dangerouslySetInnerHTML={{ __html: html }} />}
    </div>
  )
}

export function CodeSampleBlockClient({ title, description, files }: Props) {
  return (
    <div className="overflow-hidden rounded-[6px]" style={{ background: "rgba(243,243,234,.06)" }}>
      <div className="border-b border-[var(--line-dark)] px-6 py-4">
        <p className="font-label text-[.95rem] font-bold text-[var(--paper)]">{title}</p>
        {description && <p className="font-label mt-1 text-[.78rem] text-[var(--muted-light)]">{description}</p>}
      </div>

      <div className="space-y-3 p-4">
        {files.map((file) => (
          <CodeFileEntry key={file.name} {...file} />
        ))}
      </div>
    </div>
  )
}
