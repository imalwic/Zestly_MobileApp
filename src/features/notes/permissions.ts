import type { PermissionResponse } from 'expo-image-picker';

export type PermissionSource = 'camera' | 'gallery';
export type PermissionStatusValue = 'granted' | 'denied' | 'blocked' | 'unavailable';
export type PermissionAction =
  | 'open'
  | 'request'
  | 'explain-with-gallery'
  | 'open-settings'
  | 'disable';

/** Maps a permission status and source into the exact UI/system action. */
export function mapPermission(
  status: PermissionStatusValue,
  source: PermissionSource,
): PermissionAction {
  switch (status) {
    case 'granted':
      return 'open';
    case 'denied':
      return 'request';
    case 'blocked':
      return source === 'camera' ? 'explain-with-gallery' : 'open-settings';
    case 'unavailable':
      return 'disable';
  }
}

/** Converts an expo-image-picker PermissionResponse to our normalized status enum. */
export function normalizeImagePickerPermission(
  response: Pick<PermissionResponse, 'granted' | 'canAskAgain'>,
  isAvailable = true,
): PermissionStatusValue {
  if (!isAvailable) return 'unavailable';
  if (response.granted) return 'granted';
  return response.canAskAgain ? 'denied' : 'blocked';
}
