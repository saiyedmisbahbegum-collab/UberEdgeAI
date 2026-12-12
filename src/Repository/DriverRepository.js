import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  limit,
  updateDoc,
  serverTimestamp,
} from '@react-native-firebase/firestore';
import { auth, db } from '../../firebase';
import Driver from '../models/driver';

class DriverRepository {
  async getDriverProfile(uid = auth.currentUser?.uid) {
    if (!uid) throw new Error('User is not authenticated.');

    const driverQuery = query(
      collection(db, 'drivers'),
      where('authId', '==', uid),
      limit(1),
    );
    const snapshot = await getDocs(driverQuery);

    if (snapshot.empty) return null;

    const driverDoc = snapshot.docs[0];
    return Driver.fromFirestore(driverDoc.data(), driverDoc.id);
  }

  async saveDriverProfile(driverData = {}) {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error('User is not authenticated.');

    // Avoid creating a second Auto-ID driver document if registration is retried.
    const existingDriver = await this.getDriverProfile(currentUser.uid);
    if (existingDriver) return existingDriver;

    const driver = new Driver({
      ...driverData,
      authId: currentUser.uid,
      userId: currentUser.uid,
      registrationStatus: 'in_progress',
      registrationReason: '',
      isProfileComplete: false,
      isAvailable: false,
      approvedAt: null,
      approvedBy: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    // Keep the drivers collection Auto-ID design.
    const driverRef = await addDoc(
      collection(db, 'drivers'),
      driver.toFirestore(),
    );

    return new Driver({ ...driver, did: driverRef.id });
  }

  async updateDriverProfile(driverData = {}) {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error('User is not authenticated.');

    const driverQuery = query(
      collection(db, 'drivers'),
      where('authId', '==', currentUser.uid),
      limit(1),
    );
    const snapshot = await getDocs(driverQuery);

    if (snapshot.empty) throw new Error('Driver profile not found.');

    const driverDoc = snapshot.docs[0];
    const updates = { updatedAt: serverTimestamp() };

    // Only update fields permitted by the current client Firestore rules.
    if (driverData.city !== undefined) updates.city = driverData.city;
    if (driverData.vehicleType !== undefined) updates.vehicleType = driverData.vehicleType;
    if (driverData.dob !== undefined) updates.dob = driverData.dob;
    if (driverData.registrationStatus !== undefined) updates.registrationStatus = driverData.registrationStatus;
    if (driverData.registrationReason !== undefined) updates.registrationReason = driverData.registrationReason;

    await updateDoc(driverDoc.ref, updates);
    return this.getDriverProfile(currentUser.uid);
  }
}

export default new DriverRepository();
