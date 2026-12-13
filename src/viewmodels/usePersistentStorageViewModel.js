import { PersistentStorageService } from '../services/PersistentStorageService';

export const usePersistentStorageViewModel = () => {
 const handleUserCreated = async (uid) => {
    try {
      if (!uid) return null;
      await PersistentStorageService.saveUserStep(uid, false);
      const session = await PersistentStorageService.getSession();
      return session.userCreated ? session : null;
    } catch (error) {
      console.error('Failed to save user step:', error);
      return null;
    }
  };

  const handleDriverCreated = async () => {
    try {
      await PersistentStorageService.markDriverCreated();
      const session = await PersistentStorageService.getSession();
      return session.driverCreated ? session : null;
    } catch (error) {
      console.error('Failed to mark driver created:', error);
      return null;
    }
  };

  const handleLoginSuccess = async (uid, hasDriverProfile) => {
    try {
      if (!uid) return null;
      await PersistentStorageService.saveUserStep(uid, hasDriverProfile);
      const session = await PersistentStorageService.getSession();
      return session.uid ? session : null;
    } catch (error) {
      console.error('Failed to save login session:', error);
      return null;
    }
  };

  const handleLogout = async () => {
    try {
      await PersistentStorageService.clearSession();
      const session = await PersistentStorageService.getSession();
      return !session.uid;
    } catch (error) {
      console.error('Failed to clear session:', error);
      return false;
    }
  };

  const getSession = async () => {
    return await PersistentStorageService.getSession();
  };

  return {
    handleUserCreated,
    handleDriverCreated,
    handleLoginSuccess,
    handleLogout,
    getSession,
  };
};
