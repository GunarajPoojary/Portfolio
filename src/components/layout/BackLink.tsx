import Link from "next/link";

interface BackLinkProps {
  href: string;
  children: React.ReactNode;
}

export function BackLink({ href, children }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="inline-block mt-8 font-mono text-[0.78rem] border-b-2 border-ink pb-px"
    >
      {children}
    </Link>
  );
}
