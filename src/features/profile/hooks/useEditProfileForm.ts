import { zodResolver } from '@hookform/resolvers/zod';
import * as ImagePicker from 'expo-image-picker';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Linking } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { selectEffectiveUser, selectHasCustomProfile } from '../../auth/selectors';
import { mapPermission, normalizeImagePickerPermission } from '../../notes/permissions';
import {
  copyProfilePhotoToAppStorage,
  deleteProfilePhotoFile,
} from '../profilePhoto.service';
import { profileSchema, type ProfileFormValues } from '../profileSchema';
import { clearProfileOverride, setProfileOverride } from '../settingsSlice';

interface UseEditProfileFormOptions {
  visible: boolean;
  onSaved: () => void;
}

export function useEditProfileForm({ visible, onSaved }: UseEditProfileFormOptions) {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectEffectiveUser);
  const existingOverride = useAppSelector((state) => state.settings.profileOverride);
  const hasCustomProfile = useAppSelector(selectHasCustomProfile);

  // undefined = unchanged, string = newly picked temp URI, null = removed
  const [pendingPhotoUri, setPendingPhotoUri] = useState<string | null | undefined>(undefined);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [cameraBlockedVisible, setCameraBlockedVisible] = useState(false);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      email: user?.email ?? '',
    },
    mode: 'onBlur',
  });

  useEffect(() => {
    if (!visible) return;
    const id = setTimeout(() => {
      if (user) {
        form.reset({
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        });
      }
      setPendingPhotoUri(undefined);
      setPhotoError(null);
      setCameraBlockedVisible(false);
    }, 0);
    return () => clearTimeout(id);
  }, [visible, user, form]);

  const pickAvatarFromGallery = useCallback(async () => {
    setPhotoError(null);
    setCameraBlockedVisible(false);
    try {
      const current = await ImagePicker.getMediaLibraryPermissionsAsync();
      const status = normalizeImagePickerPermission(current, true);
      const action = mapPermission(status, 'gallery');

      if (action === 'request') {
        const requested = await ImagePicker.requestMediaLibraryPermissionsAsync();
        const nextStatus = normalizeImagePickerPermission(requested, true);
        if (nextStatus === 'blocked') {
          setPhotoError('Gallery access is off. Open Settings to choose a profile photo.');
          return;
        }
        if (nextStatus !== 'granted') {
          setPhotoError('Gallery permission was denied.');
          return;
        }
      } else if (action === 'open-settings') {
        setPhotoError('Gallery access is off. Open Settings to choose a profile photo.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.8,
        allowsEditing: true,
        aspect: [1, 1],
      });
      if (!result.canceled && result.assets[0]?.uri) {
        setPendingPhotoUri(result.assets[0].uri);
      }
    } catch {
      setPhotoError('Could not open gallery. Please try again.');
    }
  }, []);

  const launchAvatarCamera = useCallback(async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        quality: 0.8,
        allowsEditing: true,
        aspect: [1, 1],
      });
      if (!result.canceled && result.assets[0]?.uri) {
        setPendingPhotoUri(result.assets[0].uri);
      }
    } catch {
      setPhotoError('No camera available on this device. Choose from gallery instead.');
    }
  }, []);

  const pickAvatarFromCamera = useCallback(async () => {
    setPhotoError(null);
    try {
      const current = await ImagePicker.getCameraPermissionsAsync();
      const status = normalizeImagePickerPermission(current, true);
      const action = mapPermission(status, 'camera');

      if (action === 'open') {
        await launchAvatarCamera();
        return;
      }
      if (action === 'request') {
        const requested = await ImagePicker.requestCameraPermissionsAsync();
        const nextStatus = normalizeImagePickerPermission(requested, true);
        if (nextStatus === 'granted') {
          await launchAvatarCamera();
        } else if (nextStatus === 'blocked') {
          setCameraBlockedVisible(true);
        } else {
          setPhotoError('Camera permission was denied.');
        }
        return;
      }
      if (action === 'explain-with-gallery') {
        setCameraBlockedVisible(true);
        return;
      }
      setPhotoError('No camera available.');
    } catch {
      setPhotoError('No camera available.');
    }
  }, [launchAvatarCamera]);

  const removePendingAvatar = useCallback(() => {
    setPhotoError(null);
    setPendingPhotoUri(null);
  }, []);

  const openAppSettings = useCallback(() => {
    setCameraBlockedVisible(false);
    Linking.openSettings();
  }, []);

  const onSubmit = form.handleSubmit(async (values) => {
    if (!user) return;
    setIsSaving(true);
    setPhotoError(null);
    const oldAvatarPath =
      existingOverride?.userId === user.id ? existingOverride.avatarPath : undefined;

    try {
      let nextAvatarPath = oldAvatarPath;

      if (pendingPhotoUri === null) {
        nextAvatarPath = undefined;
      } else if (typeof pendingPhotoUri === 'string') {
        nextAvatarPath = await copyProfilePhotoToAppStorage(pendingPhotoUri, user.id);
      }

      dispatch(
        setProfileOverride({
          userId: user.id,
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          avatarPath: nextAvatarPath,
        }),
      );

      if (oldAvatarPath && oldAvatarPath !== nextAvatarPath) {
        deleteProfilePhotoFile(oldAvatarPath);
      }

      onSaved();
    } catch {
      setPhotoError("Couldn't save profile picture. Try again.");
    } finally {
      setIsSaving(false);
    }
  });

  const resetToDefault = useCallback(() => {
    const oldAvatarPath =
      user && existingOverride?.userId === user.id ? existingOverride.avatarPath : undefined;
    dispatch(clearProfileOverride());
    if (oldAvatarPath) {
      deleteProfilePhotoFile(oldAvatarPath);
    }
    onSaved();
  }, [dispatch, existingOverride, onSaved, user]);

  const previewAvatarUri =
    pendingPhotoUri === null
      ? undefined
      : typeof pendingPhotoUri === 'string'
        ? pendingPhotoUri
        : user?.avatarUri;

  const previewInitials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : 'Z';

  return {
    control: form.control,
    errors: form.formState.errors,
    hasCustomProfile,
    previewAvatarUri,
    previewInitials,
    photoError,
    isSaving,
    cameraBlockedVisible,
    setCameraBlockedVisible,
    pickAvatarFromCamera,
    pickAvatarFromGallery,
    removePendingAvatar,
    openAppSettings,
    onSubmit,
    resetToDefault,
  };
}
