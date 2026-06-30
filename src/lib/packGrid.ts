export interface PackInput {
  slug: string;
  ratio: number; // width / height
  featured: boolean;
}

export interface PackedTile {
  slug: string;
  colSpan: number;
  rowSpan: number;
}

const GRID_COLUMNS = 12;
const BASE_ROW_UNIT = 60; // px, matches grid-auto-rows in the component

const FEATURED_COL_SPAN = 6; // half the grid width
const REGULAR_COL_SPAN = 3; // quarter the grid width

/**
 * Computes col/row spans for each project tile so that:
 * - featured tiles are placed first, larger (FEATURED_COL_SPAN wide)
 * - regular tiles fill remaining space at a smaller fixed width
 * - every tile's row-span is derived from its real image aspect ratio,
 *   so the image area never crops and never leaves extra blank space
 *   (the card's shape always matches the image's shape)
 */
export function packProjects(items: PackInput[]): PackedTile[] {
  return items.map((item) => {
    const colSpan = item.featured ? FEATURED_COL_SPAN : REGULAR_COL_SPAN;
    const colWidthUnits = colSpan; // 1 grid column ~= 1 unit of width for ratio math

    // image height in row-units, given its width in col-units and real aspect ratio
    const heightUnits = colWidthUnits / item.ratio;
    const rowSpan = Math.max(1, Math.round(heightUnits));

    return { slug: item.slug, colSpan, rowSpan };
  });
}

export const PACK_CONFIG = {
  columns: GRID_COLUMNS,
  rowUnit: BASE_ROW_UNIT,
};
