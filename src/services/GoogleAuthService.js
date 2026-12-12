import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {
  GoogleAuthProvider,
  signInWithCredential,
  signOut,
} from '@react-native-firebase/auth';
import {
  doc,
  getDoc,
} from '@react-native-firebase/firestore';
import { auth, db } from '../../firebase';
const WEB_CLIENT_ID = [
  '614301093275',
  '-hv0h4lf3lde25o65m7c023mvn4j517rv',
  '.apps.googleusercontent.com',
].join('');

GoogleSignin.configure({
  webClientId: WEB_CLIENT_ID,
});
/*{
GoogleSignin.configure({ 
  //webClientId: '614301093275-ejrtluemaeui38e0je3lm17sc7nbu58n.apps.googleusercontent.com',
  webClientId: 'https://googleusercontent.com',
});
}*/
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

    const idToken = response.data?.idToken;

    if (!idToken) {
      throw new Error('Google ID token was not received.');
    }

    const credential = GoogleAuthProvider.credential(idToken);
    const userCredential = await signInWithCredential(auth, credential);
    const firebaseUser = userCredential.user;

    // Fetch single document directly at users/{firebaseUser.uid}
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    const userDocSnap = await getDoc(userDocRef);

    if (userDocSnap.exists()) {
      return {
        success: true,
        isNewUser: false,
        user: firebaseUser,
        userData: userDocSnap.data(),
        documentId: userDocSnap.id,
      };
    }

    return {
      success: true,
      isNewUser: true,
      user: firebaseUser,
      userData: null,
    };
  } catch (error) {
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      return {
        success: false,
        cancelled: true,
      };
    }

    console.log('Google Sign-In Error:', error);

    return {
      success: false,
      cancelled: false,
      error: error.message || 'Google Sign-In failed.',
    };
  }
};

export const signOutFromGoogle = async () => {
  console.log('Google Sign-out ');
  try {
    console.log('Google Sign-out signing out... ');
    await GoogleSignin.signOut();
    await signOut(auth);
  } catch (error) {
    console.log('Google Sign-Out Error:', error);
  }
};
