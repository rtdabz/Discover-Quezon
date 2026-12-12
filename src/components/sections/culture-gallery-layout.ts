// Keep the nearest previews on each side, including across the last/first boundary.
export function galleryOffset(position: number, active: number, count: number) {
  const distance = (position - active + count) % count;
  return distance > count / 2 ? distance - count : distance;
}
