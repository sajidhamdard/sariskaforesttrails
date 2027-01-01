export const BASE_PATH = "/sariskaforesttrails";

export function publicAssetPath(path: string): string {
  return `${BASE_PATH}${path}`;
}
