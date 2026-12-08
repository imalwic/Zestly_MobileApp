import * as ImagePicker from 'expo-image-picker';
import { useCallback, useEffect, useState } from 'react';
import { AppState, Linking } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { removePhoto } from '../notesSlice';
import {
  mapPermission,
  normalizeImagePickerPermission,
  type PermissionStatusValue,
} from '../permissions';
import { resolvePhotoUri, savePhotoForMeal } from '../photo.service';

export function useNotePhoto(mealId: string) {
  const dispatch = useAppDispatch();
  const note = useAppSelector((state) => state.notes.byMealId[mealId]);

  const [cameraStatus, setCameraStatus] = useState<PermissionStatusValue>('denied');
  const [cameraBlockedModalVisible, setCameraBlockedModalVisible] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [isSavingPhoto, setIsSavingPhoto] = useState(false);

  useEffect(() => {
    let mounted = true;
    const syncPermission = async () => {
      try {
        const perm = await ImagePicker.getCameraPermissionsAsync();
        if (!mounted) return;
        setCameraStatus((prev) =>
          prev === 'unavailable' ? 'unavailable' : normalizeImagePickerPermission(perm, true),
        );
      } catch {
        if (mounted) {
          setCameraStatus('unavailable');
        }
      }
    };

    void syncPermission();
    const sub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        void syncPermission();
      }
    });
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  const persistPickedAsset = useCallback(
    async (uri: string) => {
      setIsSavingPhoto(true);
      setPhotoError(null);
      try {
        await savePhotoForMeal(uri, mealId, dispatch);
      } catch {
        setPhotoError("Couldn't save photo. Try again.");
      } finally {
        setIsSavingPhoto(false);
      }
    },
    [dispatch, mealId],
  );

  const launchCamera = useCallback(async () => {
    setPhotoError(null);
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        quality: 0.8,
        allowsEditing: false,
      });
      if (!result.canceled && result.assets[0]?.uri) {
        await persistPickedAsset(result.assets[0].uri);
      }
    } catch {
      setCameraStatus('unavailable');
      setPhotoError('No camera available on this device. You can pick from your gallery.');
    }
  }, [persistPickedAsset]);

  const pickFromGallery = useCallback(async () => {
    setPhotoError(null);
    setCameraBlockedModalVisible(false);

    try {
      const current = await ImagePicker.getMediaLibraryPermissionsAsync();
      const status = normalizeImagePickerPermission(current, true);
      const action = mapPermission(status, 'gallery');

      if (action === 'request') {
        const requested = await ImagePicker.requestMediaLibraryPermissionsAsync();
        const nextStatus = normalizeImagePickerPermission(requested, true);
        if (nextStatus === 'blocked') {
          setPhotoError('Gallery access is off. Open Settings to allow photo selection.');
          return;
        }
        if (nextStatus !== 'granted') {
          setPhotoError('Gallery permission was denied.');
          return;
        }
      } else if (action === 'open-settings') {
        setPhotoError('Gallery access is off. Open Settings to allow photo selection.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.8,
        allowsEditing: false,
      });

      if (!result.canceled && result.assets[0]?.uri) {
        await persistPickedAsset(result.assets[0].uri);
      }
    } catch {
      setPhotoError('Could not open gallery. Please try again.');
    }
  }, [persistPickedAsset]);

  const pickFromCamera = useCallback(async () => {
    setPhotoError(null);
    const current = await ImagePicker.getCameraPermissionsAsync();
    const status = normalizeImagePickerPermission(
      current,
      cameraStatus !== 'unavailable',
    );
    setCameraStatus(status);
    const action = mapPermission(status, 'camera');

    if (action === 'open') {
      await launchCamera();
      return;
    }

    if (action === 'request') {
      const requested = await ImagePicker.requestCameraPermissionsAsync();
      const nextStatus = normalizeImagePickerPermission(requested, true);
      setCameraStatus(nextStatus);
      if (nextStatus === 'granted') {
        await launchCamera();
      } else if (nextStatus === 'blocked') {
        setCameraBlockedModalVisible(true);
      } else {
        setPhotoError('Camera permission was denied');
      }
      return;
    }

    if (action === 'explain-with-gallery') {
      setCameraBlockedModalVisible(true);
      return;
    }

    setPhotoError('No camera available');
  }, [cameraStatus, launchCamera]);

  const openAppSettings = useCallback(() => {
    setCameraBlockedModalVisible(false);
    Linking.openSettings();
  }, []);

  const handleRemovePhoto = useCallback(() => {
    setPhotoError(null);
    dispatch(removePhoto(mealId));
  }, [dispatch, mealId]);

  const photoUri = note?.photoPath ? resolvePhotoUri(note.photoPath) : undefined;

  return {
    noteText: note?.text ?? '',
    photoUri,
    cameraUnavailable: cameraStatus === 'unavailable',
    cameraBlockedModalVisible,
    setCameraBlockedModalVisible,
    photoError,
    isSavingPhoto,
    pickFromCamera,
    pickFromGallery,
    openAppSettings,
    handleRemovePhoto,
  };
}
