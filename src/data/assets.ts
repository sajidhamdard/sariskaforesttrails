import manifest from "./assets.json";

export const resortLogo = manifest.logo;
export const resortPhotos = manifest.photos;

export function getPhoto(id: string) {
  const photo = resortPhotos.find((item) => item.id === id);

  if (!photo) {
    throw new Error(`Missing resort photo mapping for "${id}".`);
  }

  return photo;
}
