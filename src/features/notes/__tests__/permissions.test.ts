import { mapPermission, normalizeImagePickerPermission } from '../permissions';

describe('permissions mapping', () => {
  it('maps every camera permission status to the expected action', () => {
    expect(mapPermission('granted', 'camera')).toBe('open');
    expect(mapPermission('denied', 'camera')).toBe('request');
    expect(mapPermission('blocked', 'camera')).toBe('explain-with-gallery');
    expect(mapPermission('unavailable', 'camera')).toBe('disable');
  });

  it('maps every gallery permission status to the expected action', () => {
    expect(mapPermission('granted', 'gallery')).toBe('open');
    expect(mapPermission('denied', 'gallery')).toBe('request');
    expect(mapPermission('blocked', 'gallery')).toBe('open-settings');
    expect(mapPermission('unavailable', 'gallery')).toBe('disable');
  });

  it('normalizes expo-image-picker permission responses', () => {
    expect(normalizeImagePickerPermission({ granted: true, canAskAgain: true })).toBe('granted');
    expect(normalizeImagePickerPermission({ granted: false, canAskAgain: true })).toBe('denied');
    expect(normalizeImagePickerPermission({ granted: false, canAskAgain: false })).toBe('blocked');
    expect(normalizeImagePickerPermission({ granted: true, canAskAgain: true }, false)).toBe(
      'unavailable',
    );
  });
});
