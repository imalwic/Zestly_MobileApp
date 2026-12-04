import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { clearAuthToken, getAuthToken } from '../../../shared/services/keychain';
import { mealApi } from '../../recipes/api/mealApi';
import { authApi } from '../api/authApi';
import { setChecking, setSignedIn, setSignedOut } from '../authSlice';
import { selectEffectiveUser } from '../selectors';

export function useAuthSession() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);
  const user = useAppSelector(selectEffectiveUser);

  const restoreSession = useCallback(async () => {
    dispatch(setChecking());
    const token = await getAuthToken();
    if (!token) {
      dispatch(setSignedOut());
      return;
    }

    try {
      const profile = await dispatch(
        authApi.endpoints.getMe.initiate(undefined, { forceRefetch: true }),
      ).unwrap();
      dispatch(setSignedIn(profile));
    } catch {
      await clearAuthToken();
      dispatch(authApi.util.resetApiState());
      dispatch(setSignedOut());
    }
  }, [dispatch]);

  const logout = useCallback(async () => {
    await clearAuthToken();
    dispatch(setSignedOut());
    dispatch(authApi.util.resetApiState());
    dispatch(mealApi.util.resetApiState());
  }, [dispatch]);

  return {
    status,
    user,
    restoreSession,
    logout,
  };
}
