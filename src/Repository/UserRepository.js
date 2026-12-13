import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from '@react-native-firebase/firestore';
import { auth, db } from '../../firebase';
import AuthUser from '../models/AuthUserModel';

class UserRepository {
  async saveUserProfile(userData) {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error('User is not authenticated.');

    const uid = currentUser.uid;
    const userRef = doc(db, 'users', uid);
    const snapshot = await getDoc(userRef);

    if (snapshot.exists()) {
      // Match the currently published Firestore rule: only these fields are client-editable.
      await updateDoc(userRef, {
        firstName: userData.firstName ?? '',
        lastName: userData.lastName ?? '',
        email: userData.email ?? '',
        phoneNo: userData.phoneNo ?? '',
        updatedAt: serverTimestamp(),
      });
    } else {
      const user = new AuthUser({
        ...userData,
        uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await setDoc(userRef, user.toFirestore());
    }

    return this.getUserProfile(uid);
  }

  async getUserProfile(uid = auth.currentUser?.uid) {
    if (!uid) throw new Error('User is not authenticated.');
    const snapshot = await getDoc(doc(db, 'users', uid));
    if (!snapshot.exists()) return null;
    return AuthUser.fromFirestore(snapshot.data(), uid);
  }

  async updateUserProfile(userData) {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error('User is not authenticated.');

    await updateDoc(doc(db, 'users', currentUser.uid), {
      firstName: userData.firstName ?? '',
      lastName: userData.lastName ?? '',
      email: userData.email ?? '',
      phoneNo: userData.phoneNo ?? '',
      updatedAt: serverTimestamp(),
    });

    return this.getUserProfile(currentUser.uid);
  }
  
  async userCheckExists(uid) {
    try {
       console.log("UserCheckRepository in userCheckExists");
      const userRef = doc(db, 'users', uid);
      const userSnapshot = await getDoc(userRef);

      if (userSnapshot.exists()) {
        console.log("UserCheckRepository user exist");
        return {
          success: true,
          exists: true,
          userData: userSnapshot.data(),
        };
      }
      console.log("UserCheckRepository user not exist");
      return {
        success: true,
        exists: false,
        userData: null,
      };

    } catch (error) {
      console.error('Check User Error:', error);

      return {
        success: false,
        exists: false,
        message: error.message,
      };
    }
  }
}

export default new UserRepository();
