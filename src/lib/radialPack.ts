export interface RadialInput {
  slug: string;
  ratio: number; // width / height
  featured: boolean;
}

export interface RadialBox {
  slug: string;
  left: number;
  top: number;
  width: number;
  height: number; // total card height = imageHeight + detailsHeight
  imageHeight: number;
  detailsHeight: number;
  maxHoverScale: number;
  featured: boolean;
}

interface InternalBox {
  slug: string;
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
  imageHeight: number;
  detailsHeight: number;
  featured: boolean;
}

// Target AREA (px^2) for the IMAGE portion only, per role. The details
// block height is added on top of this afterward, so featured cards stay
// visually bigger overall regardless of their own image's aspect ratio.
const FEATURED_IMAGE_AREA = 64000; // e.g. ~290 x 220
const REGULAR_IMAGE_AREA = 22000; // e.g. ~165 x 135

const FEATURED_DETAILS_HEIGHT = 92;
const REGULAR_DETAILS_HEIGHT = 56;

const GAP = 18;
const MAX_HOVER_SCALE = 1.15;
const HOVER_STEP = 0.01;
const HOVER_PAD = 4;

// Golden angle, used to scatter placement order so items don't align into
// visible rings/rows — this is what breaks the "looks like a grid" effect.
const GOLDEN_ANGLE = 137.50776;

function overlaps(a: InternalBox, b: InternalBox, pad: number): boolean {
  return !(
    a.right + pad < b.left ||
    a.left - pad > b.right ||
    a.bottom + pad < b.top ||
    a.top - pad > b.bottom
  );
}

function dimsFor(ratio: number, targetImageArea: number, detailsHeight: number) {
  // image area = width * imageHeight = (imageHeight * ratio) * imageHeight
  const imageHeight = Math.sqrt(targetImageArea / ratio);
  const width = imageHeight * ratio;
  const height = imageHeight + detailsHeight;
  return { width, imageHeight, detailsHeight, height };
}

function findPlacement(
  width: number,
  height: number,
  centerX: number,
  centerY: number,
  placed: InternalBox[],
  startAngleDeg: number
): { left: number; top: number } {
  if (placed.length === 0) {
    return { left: centerX - width / 2, top: centerY - height / 2 };
  }

  for (let radius = 10; radius < 1400; radius += 4) {
    for (let step = 0; step < 90; step++) {
      const angleDeg = (startAngleDeg + step * 4) % 360;
      const angle = (Math.PI / 180) * angleDeg;
      const left = centerX + radius * Math.cos(angle) - width / 2;
      const top = centerY + radius * Math.sin(angle) * 0.82 - height / 2;
      const candidate: InternalBox = {
        slug: "",
        left,
        top,
        right: left + width,
        bottom: top + height,
        width,
        height,
        imageHeight: 0,
        detailsHeight: 0,
        featured: false,
      };
      const collides = placed.some((box) => overlaps(candidate, box, GAP));
      if (!collides) return { left, top };
    }
  }

  const maxRight = Math.max(...placed.map((b) => b.right), centerX);
  return { left: maxRight + GAP, top: centerY - height / 2 };
}

function computeMaxHoverScale(box: InternalBox, all: InternalBox[]): number {
  const cx = (box.left + box.right) / 2;
  const cy = (box.top + box.bottom) / 2;
  let safeScale = 1.0;

  for (let s = 1.0; s <= MAX_HOVER_SCALE + HOVER_STEP; s += HOVER_STEP) {
    const w = box.width * s;
    const h = box.height * s;
    const test: InternalBox = {
      slug: "",
      left: cx - w / 2,
      top: cy - h / 2,
      right: cx + w / 2,
      bottom: cy + h / 2,
      width: w,
      height: h,
      imageHeight: 0,
      detailsHeight: 0,
      featured: false,
    };
    const collides = all.some(
      (other) => other !== box && overlaps(test, other, HOVER_PAD)
    );
    if (collides) break;
    safeScale = s;
  }

  return Math.min(safeScale, MAX_HOVER_SCALE);
}

/**
 * Places featured items first, centered as a cluster, then radially places
 * regular items outward around them. Each card's IMAGE area is fixed per
 * role (featured vs regular) so featured items are always visually larger
 * regardless of their own image's aspect ratio. A fixed-height details
 * block is appended below the image, and collision detection accounts for
 * the full card height (image + details), not just the image.
 */
export function packRadial(
  items: RadialInput[],
  centerX: number,
  centerY: number
): RadialBox[] {
  const featured = items.filter((i) => i.featured);
  const regular = items.filter((i) => !i.featured);

  const placed: InternalBox[] = [];
  let angleCursor = 0;

  function placeItem(
    item: RadialInput,
    targetImageArea: number,
    detailsHeight: number
  ) {
    const { width, imageHeight, height } = dimsFor(
      item.ratio,
      targetImageArea,
      detailsHeight
    );
    const startAngle = (angleCursor * GOLDEN_ANGLE) % 360;
    angleCursor++;
    const { left, top } = findPlacement(
      width,
      height,
      centerX,
      centerY,
      placed,
      startAngle
    );
    placed.push({
      slug: item.slug,
      left,
      top,
      right: left + width,
      bottom: top + height,
      width,
      height,
      imageHeight,
      detailsHeight,
      featured: item.featured,
    });
  }

  featured.forEach((item) =>
    placeItem(item, FEATURED_IMAGE_AREA, FEATURED_DETAILS_HEIGHT)
  );
  regular.forEach((item) =>
    placeItem(item, REGULAR_IMAGE_AREA, REGULAR_DETAILS_HEIGHT)
  );

  return placed.map((box) => ({
    slug: box.slug,
    left: box.left,
    top: box.top,
    width: box.width,
    height: box.height,
    imageHeight: box.imageHeight,
    detailsHeight: box.detailsHeight,
    featured: box.featured,
    maxHoverScale: computeMaxHoverScale(box, placed),
  }));
}

export function getBoundingSize(boxes: RadialBox[]) {
  if (boxes.length === 0) return { width: 0, height: 0 };

  const minLeft = Math.min(...boxes.map((b) => b.left));
  const maxRight = Math.max(...boxes.map((b) => b.left + b.width));
  const minTop = Math.min(...boxes.map((b) => b.top));
  const maxBottom = Math.max(...boxes.map((b) => b.top + b.height));

  return {
    width: maxRight - minLeft,
    height: maxBottom - minTop,
    offsetX: -minLeft,
    offsetY: -minTop,
  };
}