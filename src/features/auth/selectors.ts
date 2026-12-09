import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../app/rootReducer';
import { resolveProfilePhotoUri } from '../profile/profilePhoto.service';
import type { AuthUser } from './types';

const selectAuthUser = (state: RootState) => state.auth.user;
const selectProfileOverride = (state: RootState) => state.settings.profileOverride;

export const selectEffectiveUser = createSelector(
  [selectAuthUser, selectProfileOverride],
  (user, override): AuthUser | null => {
    if (!user) return null;
    if (override && override.userId === user.id) {
      return {
        ...user,
        firstName: override.firstName,
        lastName: override.lastName,
        email: override.email,
        avatarUri: override.avatarPath
          ? resolveProfilePhotoUri(override.avatarPath)
          : undefined,
      };
    }
    return user;
  },
);

export const selectHasCustomProfile = createSelector(
  [selectAuthUser, selectProfileOverride],
  (user, override): boolean => Boolean(user && override && override.userId === user.id),
);
