import { Directory, File, Paths } from 'expo-file-system';

export const PROFILE_PHOTOS_DIR_NAME = 'profile-photos';

function getProfilePhotosDirectory(): Directory {
  return new Directory(Paths.document, PROFILE_PHOTOS_DIR_NAME);
}

/** Resolves a stored relative profile photo path against the current documents directory. */
export function resolveProfilePhotoUri(relativePath: string): string {
  return new File(Paths.document, relativePath).uri;
}

/** Copies a picked avatar image into app documents storage so it survives restarts. */
export async function copyProfilePhotoToAppStorage(
  tempUri: string,
  userId: number,
  timestamp = Date.now(),
): Promise<string> {
  const dir = getProfilePhotosDirectory();
  if (!dir.exists) {
    dir.create({ intermediates: true, idempotent: true });
  }

  const fileName = `avatar-${userId}-${timestamp}.jpg`;
  const sourceFile = new File(tempUri);
  const destFile = new File(dir, fileName);

  await sourceFile.copy(destFile, { overwrite: true });
  return `${PROFILE_PHOTOS_DIR_NAME}/${fileName}`;
}

/** Deletes an old profile photo file if it exists, ignoring IO errors. */
export function deleteProfilePhotoFile(relativePath: string): void {
  try {
    const file = new File(Paths.document, relativePath);
    if (file.exists) {
      file.delete();
    }
  } catch {
    // Ignore cleanup errors; startup sweep retries on next launch.
  }
}

/** Removes any unreferenced avatar files from profile-photos/ on startup. */
export function sweepOrphanProfilePhotos(activeAvatarPath?: string): void {
  try {
    const dir = getProfilePhotosDirectory();
    if (!dir.exists) return;

    const entries = dir.list();
    for (const entry of entries) {
      if (entry instanceof File) {
        const relativePath = `${PROFILE_PHOTOS_DIR_NAME}/${entry.name}`;
        if (relativePath !== activeAvatarPath) {
          try {
            entry.delete();
          } catch {
            // Ignore individual deletion failure.
          }
        }
      }
    }
  } catch {
    // Ignore directory read errors.
  }
}
