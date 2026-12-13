import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PersistentStorageModel } from '../models/PersistentStorageModel';

const UID_KEY = 'user_uid';
const ONBOARDING_KEY = 'onboarding_status';

export const PersistentStorageService = {
  // Step 1: Save uid after User is created (or on Login)
  async saveUserStep(uid, isDriverCreated = false) {
    try {
      await SecureStore.setItemAsync(UID_KEY, String(uid));
      await AsyncStorage.setItem(
        ONBOARDING_KEY,
        JSON.stringify({
          userCreated: true,
          driverCreated: Boolean(isDriverCreated),
        })
      );
    } catch (error) {
      console.error('Error saving user step:', error);
    }
  },

  // Step 2: Mark driver profile as created
  async markDriverCreated() {
    try {
      const current = await this.getSession();
      if (!current.uid) return;

      await AsyncStorage.setItem(
        ONBOARDING_KEY,
        JSON.stringify({
          userCreated: true,
          driverCreated: true,
        })
      );
    } catch (error) {
      console.error('Error marking driver created:', error);
    }
  },

  // Read current session state
  async getSession() {
    try {
      const uid = await SecureStore.getItemAsync(UID_KEY);
      const rawStatus = await AsyncStorage.getItem(ONBOARDING_KEY);

      // Clears stale iOS Keychain UID if app was uninstalled and reinstalled
      if (uid && !rawStatus) {
        await SecureStore.deleteItemAsync(UID_KEY);
        return PersistentStorageModel();
      }

      const status = rawStatus ? JSON.parse(rawStatus) : {};

      return PersistentStorageModel({
        uid,
        userCreated: status.userCreated,
        driverCreated: status.driverCreated,
      });
    } catch (error) {
      console.error('Error reading session:', error);
      return PersistentStorageModel();
    }
  },

  // Clear all stored data on Logout
  async clearSession() {
    try {
      await SecureStore.deleteItemAsync(UID_KEY);
      await AsyncStorage.removeItem(ONBOARDING_KEY);
    } catch (error) {
      console.error('Error clearing session:', error);
    }
  },
};
