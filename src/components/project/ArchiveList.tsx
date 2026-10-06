import { Tag } from "@/components/ui/Tag";
import type { ListItem } from "@/types";
import Link from "next/link";

function Rows({ items }: { items: ListItem[] }) {
  return (
    <div className="alist sk">
      {items.map((item) => (
        <div className="arow" key={item.key}>
          <h3>
            {item.title}
            {item.featured && <Tag className="solid">Featured</Tag>}
          </h3>
          <p>{item.summary}</p>
          <div className="end">
            <Tag>{item.period}</Tag>
            {item.sourceLost && (
              <Tag className="lost">Source lost</Tag>
            )}
            {item.detailHref && (
              <Link href={item.detailHref} className="sk">
                Details
              </Link>
            )}
            {item.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="sk ink"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Rows grouped under year headings (items must already be newest first). */
export function ArchiveList({
  items,
  byYear = false,
}: {
  items: ListItem[];
  byYear?: boolean;
}) {
  if (!byYear) return <Rows items={items} />;

  const years = [...new Set(items.map((i) => i.sortDate.slice(0, 4)))];
  return (
    <>
      {years.map((year) => (
        <div key={year}>
          <h3 className="sh agroup">{year}</h3>
          <Rows items={items.filter((i) => i.sortDate.startsWith(year))} />
        </div>
      ))}
    </>
  );
}
