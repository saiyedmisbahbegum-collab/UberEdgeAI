
import app, {
  auth,
  db,
  storage,
  realtimeDb,
} from './firebase';

import {
  doc,
  setDoc,
  getDoc,
  deleteDoc,
} from '@react-native-firebase/firestore';

export const testFirebase = () => {
  try {
    console.log('Firebase App:', app.name);
    console.log('Authentication:', !!auth);
    console.log('Firestore:', !!db);
    console.log('Storage:', !!storage);
    console.log('Realtime Database:', !!realtimeDb);

    return true;
  } catch (error) {
    console.error('Firebase initialization failed:', error);
    return false;
  }
};

export const testFirestore = async () => {
  const testRef = doc(db, '_connection_tests', 'android_test');

  try {
    console.log('Starting Firestore test...');

    console.log('Attempting Firestore write...');

await Promise.race([
  setDoc(testRef, {
    message: 'Uber EdgeAI Firebase connection successful',
    platform: 'Android',
    testedAt: new Date().toISOString(),
  }),
  new Promise((_, reject) =>
    setTimeout(
      () => reject(new Error('Firestore write timed out after 15 seconds')),
      15000
    )
  ),
]);

console.log('Firestore WRITE: SUCCESS');

    const snapshot = await getDoc(testRef);

    if (!snapshot.exists()) {
      throw new Error('Test document was not found.');
    }

    console.log('Firestore READ: SUCCESS');
    console.log('Firestore DATA:', snapshot.data());

    await deleteDoc(testRef);

    console.log('Firestore DELETE: SUCCESS');

    return true;
  } catch (error) {
    console.error(
      'Firestore TEST FAILED:',
      error.code,
      error.message
    );

    return false;
  }
};
