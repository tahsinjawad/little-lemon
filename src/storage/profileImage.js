import { Directory, File, Paths } from 'expo-file-system';

// Picker files are temporary, so chosen photos are copied into the documents folder.
const PROFILE_DIR = new Directory(Paths.document, 'profile');

export async function saveProfileImage(pickedUri) {
  PROFILE_DIR.create({ intermediates: true, idempotent: true });

  // Unique name so the image cache never shows the previous photo.
  const destination = new File(PROFILE_DIR, `avatar-${Date.now()}.jpg`);
  await new File(pickedUri).copy(destination);
  return destination.uri;
}

export function deleteProfileImage(uri) {
  if (!uri) return;
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
  }
}

export function isSavedProfileImage(uri) {
  return Boolean(uri) && uri.startsWith(PROFILE_DIR.uri);
}
