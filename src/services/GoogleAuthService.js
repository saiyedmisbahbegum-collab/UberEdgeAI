import { GoogleSignin } from '@react-native-google-signin/google-signin';
import {GoogleAuthProvider,signInWithCredential,} from '@react-native-firebase/auth';
import { collection, query, where, getDocs,} from '@react-native-firebase/firestore';
import { auth, db } from '../../firebase';
import './config/googleSignInConfig';

export const signInWithGoogle = async () => {
  try {
    await GoogleSignin.hasPlayServices({
      showPlayServicesUpdateDialog: true,
    });

    const response = await GoogleSignin.signIn();

    if (response.type !== 'success') {
      return {
        success: false,
        cancelled: true,
      };
    }

    const idToken = response.data.idToken;

    if (!idToken) {
      throw new Error('Google ID token was not received.');
    }

    const credential = GoogleAuthProvider.credential(idToken);

    const userCredential = await signInWithCredential(
      auth,
      credential,
    );

    const firebaseUser = userCredential.user;

    // Find existing user using Firebase Authentication UID
    const usersRef = collection(db, 'users');

    const userQuery = query(
      usersRef,
      where('uid', '==', firebaseUser.uid),
    );

    const userSnapshot = await getDocs(userQuery);

    if (!userSnapshot.empty) {
      const userDoc = userSnapshot.docs[0];

      return {
        success: true,
        isNewUser: false,
        user: firebaseUser,
        userData: userDoc.data(),
        documentId: userDoc.id,
      };
    }

    return {
      success: true,
      isNewUser: true,
      user: firebaseUser,
      userData: null,
    };

  } catch (error) {
    console.log('Google Sign-In Error:', error);

    return {
      success: false,
      cancelled: false,
      error: error.message,
    };
  }
};
