import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from '@react-native-firebase/firestore';
import { auth, db } from '../../firebase';
import AuthUser from '../models/AuthUser';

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
}

export default new UserRepository();
