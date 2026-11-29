// Product photos exist in three widths: name-400.webp, name-700.webp and the 1024px original.
const SIZED = /^\/assets\/images\/(Product\/[^/]+|prod_[^/]+|team_thumb)\.webp$/;

/** srcSet for a product photo, or undefined for any other image. */
export function productSrcSet(src: string): string | undefined {
  if (!SIZED.test(src)) return undefined;
  const url = encodeURI(src); // file names contain spaces, which would break srcSet
  const base = url.replace(/\.webp$/, "");
  return `${base}-400.webp 400w, ${base}-700.webp 700w, ${url} 1024w`;
}
