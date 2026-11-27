import { Image } from 'expo-image';
const MENU_URL =
  'https://raw.githubusercontent.com/Meta-Mobile-Developer-PC/Working-With-Data-API/main/capstone.json';

const IMAGE_BASE_URL =
  'https://github.com/Meta-Mobile-Developer-PC/Working-With-Data-API/blob/main/images';

export function getMenuImageUrl(imageFileName) {
  // File name is used exactly as the API sends it; only URL-encoded.
  return `${IMAGE_BASE_URL}/${encodeURIComponent(imageFileName)}?raw=true`;
}

export async function fetchMenu() {
  const response = await fetch(MENU_URL);

  if (!response.ok) {
    throw new Error(`Could not load the menu (error ${response.status})`);
  }

  const json = await response.json();

  return json.menu.map((item) => ({
    name: item.name,
    price: Number(item.price),
    description: item.description,
    image: item.image,
    category: item.category,
  }));
}

export function prefetchMenuImages(items) {
  const urls = items.map((item) => getMenuImageUrl(item.image));
  Image.prefetch(urls, 'memory-disk').catch(() => {});
}
