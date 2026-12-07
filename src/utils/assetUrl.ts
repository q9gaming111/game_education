export function resolveAssetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (path.startsWith('/assets/')) {
    return `${base}${path.slice(1)}`;
  }
  return path;
}
