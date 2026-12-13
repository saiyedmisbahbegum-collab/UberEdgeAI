
import {
  doc,
  getDoc,
  setDoc,
  Timestamp,
} from 'firebase/firestore';

import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';

import { db, storage } from '../config/firebase';
import DriverDocumentModel from '../models/DriverDocumentModel';

class DriverDocsRepository {

  static validateDocuments({
    driverId,
    licenceNumber,
    licenceFront,
    licenceBack,
    aadhaarNumber,
    aadhaarFront,
    aadhaarBack,
    rcNumber,
    rcFront,
    rcBack,
    profilePhoto,
  }) {
    if (!driverId) {
      throw new Error('Driver ID is missing.');
    }

    if (!licenceNumber?.trim()) {
      throw new Error('Driving Licence number is required.');
    }

    if (!aadhaarNumber?.trim()) {
      throw new Error('Aadhaar number is required.');
    }

    if (!/^\d{12}$/.test(aadhaarNumber.replace(/\s|-/g, ''))) {
      throw new Error('Please enter a valid 12-digit Aadhaar number.');
    }

    if (!rcNumber?.trim()) {
      throw new Error('RC number is required.');
    }

    const requiredImages = [
      licenceFront,
      licenceBack,
      aadhaarFront,
      aadhaarBack,
      rcFront,
      rcBack,
      profilePhoto,
    ];

    if (requiredImages.some(image => !image?.uri)) {
      throw new Error('Please upload all required document images.');
    }
  }


  static async uploadImage(driverId, folder, image) {

    if (!image?.uri) {
      throw new Error(`Missing image for ${folder}`);
    }

    const extension =
      image.mimeType?.split('/')[1] || 'jpg';

    const fileName =
      `${Date.now()}_${Math.random().toString(36).slice(2)}.${extension}`;

    const storagePath =
      `driverDocs/${driverId}/${folder}/${fileName}`;

    const storageRef = ref(storage, storagePath);

    const response = await fetch(image.uri);
    const blob = await response.blob();

    try {
      await uploadBytes(storageRef, blob, {
        contentType: image.mimeType || 'image/jpeg',
      });
    } finally {
      blob.close?.();
    }

    return storagePath;
  }

  static async uploadAllDocuments(driverId, images) {

    const uploadedPaths = [];

    const upload = async (folder, image) => {
      const path = await this.uploadImage(
        driverId,
        folder,
        image
      );

      uploadedPaths.push(path);

      return path;
    };

    try {
      const [
        licenceFrontPath,
        licenceBackPath,
        aadhaarFrontPath,
        aadhaarBackPath,
        rcFrontPath,
        rcBackPath,
        profilePhotoPath,
      ] = await Promise.all([
        upload('licence', images.licenceFront),
        upload('licence', images.licenceBack),
        upload('aadhaar', images.aadhaarFront),
        upload('aadhaar', images.aadhaarBack),
        upload('vehicleRC', images.rcFront),
        upload('vehicleRC', images.rcBack),
        upload('profile', images.profilePhoto),
      ]);

      return {
        licenceFrontPath,
        licenceBackPath,
        aadhaarFrontPath,
        aadhaarBackPath,
        rcFrontPath,
        rcBackPath,
        profilePhotoPath,
        uploadedPaths,
      };

    } catch (error) {

      // Remove files uploaded during this failed attempt.
      await Promise.allSettled(
        uploadedPaths.map(path =>
          deleteObject(ref(storage, path))
        )
      );

      throw error;
    }
  }

  static async submitDriverDocuments({
    driverId,
    licenceNumber,
    aadhaarNumber,
    rcNumber,
    images,
  }) {

    this.validateDocuments({
      driverId,
      licenceNumber,
      licenceFront: images?.licenceFront,
      licenceBack: images?.licenceBack,
      aadhaarNumber,
      aadhaarFront: images?.aadhaarFront,
      aadhaarBack: images?.aadhaarBack,
      rcNumber,
      rcFront: images?.rcFront,
      rcBack: images?.rcBack,
      profilePhoto: images?.profilePhoto,
    });

    let uploadedPaths = [];

    try {
   const uploaded = await this.uploadAllDocuments(
        driverId,
        images
      );

      uploadedPaths = uploaded.uploadedPaths;

      // Store only masked Aadhaar number.
      const normalizedAadhaar =
        aadhaarNumber.replace(/\s|-/g, '');

      const maskedAadhaar =
        `XXXX-XXXX-${normalizedAadhaar.slice(-4)}`;

      // Create model.
      const documentModel = new DriverDocumentModel({

        driverId,

        licenceNumber: licenceNumber.trim(),
        licenceFrontImagePath: uploaded.licenceFrontPath,
        licenceBackImagePath: uploaded.licenceBackPath,
        licenceStatus: 'pending',

        aadhaarNumber: maskedAadhaar,
        aadhaarFrontImagePath: uploaded.aadhaarFrontPath,
        aadhaarBackImagePath: uploaded.aadhaarBackPath,
        aadhaarStatus: 'pending',

        rcNumber: rcNumber.trim(),
        rcFrontImagePath: uploaded.rcFrontPath,
        rcBackImagePath: uploaded.rcBackPath,
        rcStatus: 'pending',

        profilePhotoPath: uploaded.profilePhotoPath,
        profilePhotoStatus: 'pending',

        overallStatus: 'pending',
        submittedAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });

      // Save to DriverDocs collection.
      const documentRef = doc(
        db,
        'DriverDocs',
        driverId
      );

      await setDoc(
        documentRef,
        documentModel.toFirestore()
      );

      return {
        success: true,
        message: 'Driver documents submitted successfully.',
        data: documentModel,
      };

    } catch (error) {

      // Clean up uploaded files if Firestore saving fails.
      if (uploadedPaths.length > 0) {
        await Promise.allSettled(
          uploadedPaths.map(path =>
            deleteObject(ref(storage, path))
          )
        );
      }

      console.error(
        'Driver document submission error:',
        error
      );

      throw new Error(
        error.message || 'Failed to submit driver documents.'
      );
    }
  }

  static async getDriverDocuments(driverId) {

    if (!driverId) {
      throw new Error('Driver ID is required.');
    }

    const documentRef = doc(
      db,
      'DriverDocs',
      driverId
    );

    const snapshot = await getDoc(documentRef);

    if (!snapshot.exists()) {
      return null;
    }

    return DriverDocumentModel.fromFirestore(
      snapshot.data()
    );
  }

 
  static async getDocumentImageUrl(storagePath) {

    if (!storagePath) {
      return null;
    }

    const storageRef = ref(storage, storagePath);

    return await getDownloadURL(storageRef);
  }
}

export default DriverDocsRepository;
