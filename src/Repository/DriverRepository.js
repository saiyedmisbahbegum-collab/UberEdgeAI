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
import Driver from '../models/DriverModel';

class DriverRepository {
  async getDriverProfile(uid = auth.currentUser?.uid) {
    if (!uid) throw new Error('User is not authenticated.');

    const driverQuery = query(
      collection(db, 'drivers'),
      where('uid', '==', uid),
      limit(1),
    );
    const snapshot = await getDocs(driverQuery);

    if (snapshot.empty) return null;

    const driverDoc = snapshot.docs[0];
    return Driver.fromFirestore(driverDoc.data(), driverDoc.id);
  }

  async saveDriverProfile(driverData = {}) {
    const uid = driverData.uid || auth.currentUser?.uid;
    if (!uid) throw new Error('User is not authenticated.');

    // Avoid creating a duplicate Auto-ID driver document if registration is retried
    const existingDriver = await this.getDriverProfile(uid);
    if (existingDriver) {
      return await this.updateDriverProfile({ ...driverData, uid });
    }

    const driver = new Driver({
      ...driverData,
      uid,
      registrationStatus: driverData.registrationStatus || 'in_progress',
      registrationReason: driverData.registrationReason || '',
      isProfileComplete: Boolean(driverData.isProfileComplete),
      isAvailable: false,
      approvedAt: null,
      approvedBy: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    // Save using Auto-ID in `drivers` collection
    const driverRef = await addDoc(
      collection(db, 'drivers'),
      driver.toFirestore(),
    );

    return new Driver({ ...driver, did: driverRef.id });
  }

  async updateDriverProfile(driverData = {}) {
    const uid = driverData.uid || auth.currentUser?.uid;
    if (!uid) throw new Error('User is not authenticated.');

    const driverQuery = query(
      collection(db, 'drivers'),
      where('uid', '==', uid),
      limit(1),
    );
    const snapshot = await getDocs(driverQuery);

    if (snapshot.empty) throw new Error('Driver profile not found.');

    const driverDoc = snapshot.docs[0];
    const updates = { updatedAt: serverTimestamp() };

    if (driverData.state !== undefined) updates.state = driverData.state;
    if (driverData.city !== undefined) updates.city = driverData.city;
    if (driverData.vehicleType !== undefined) updates.vehicleType = driverData.vehicleType;
    if (driverData.dob !== undefined) updates.dob = driverData.dob;
    if (driverData.registrationStatus !== undefined) updates.registrationStatus = driverData.registrationStatus;
    if (driverData.registrationReason !== undefined) updates.registrationReason = driverData.registrationReason;
    if (driverData.isProfileComplete !== undefined) updates.isProfileComplete = driverData.isProfileComplete;

    await updateDoc(driverDoc.ref, updates);
    return this.getDriverProfile(uid);
  }

  async driverCheckExists(uid) {
    try {
      console.log('DriverRepository in driverCheckExists');
      if (!uid) {
        return { success: false, exists: false, message: 'UID is required' };
      }

      // Query by `uid` because `drivers` collection uses Auto-ID documents
      const driverQuery = query(
        collection(db, 'drivers'),
        where('uid', '==', uid),
        limit(1),
      );
      const snapshot = await getDocs(driverQuery);

      if (!snapshot.empty) {
        const driverDoc = snapshot.docs[0];
        console.log('DriverRepository driver exist');
        return {
          success: true,
          exists: true,
          driverData: Driver.fromFirestore(driverDoc.data(), driverDoc.id),
        };
      }

      console.log('DriverRepository driver not exist');
      return {
        success: true,
        exists: false,
        driverData: null,
      };
    } catch (error) {
      console.error('Check DriverError:', error);
      return {
        success: false,
        exists: false,
        message: error.message,
      };
    }
  }
}

export default new DriverRepository();
