
class DriverDocumentModel {
  constructor({
    driverId = '',

    licenceNumber = '',
    licenceFrontImagePath = '',
    licenceBackImagePath = '',
    licenceStatus = 'not_submitted',

    aadhaarNumber = '',
    aadhaarFrontImagePath = '',
    aadhaarBackImagePath = '',
    aadhaarStatus = 'not_submitted',

    rcNumber = '',
    rcFrontImagePath = '',
    rcBackImagePath = '',
    rcStatus = 'not_submitted',

    profilePhotoPath = '',
    profilePhotoStatus = 'not_submitted',

    overallStatus = 'not_submitted',
    submittedAt = null,
    updatedAt = null,
  } = {}) {
    this.driverId = driverId;

    this.licence = {
      number: licenceNumber,
      frontImagePath: licenceFrontImagePath,
      backImagePath: licenceBackImagePath,
      status: licenceStatus,
    };

    this.aadhaar = {
      number: aadhaarNumber,
      frontImagePath: aadhaarFrontImagePath,
      backImagePath: aadhaarBackImagePath,
      status: aadhaarStatus,
    };

    this.vehicleRC = {
      number: rcNumber,
      frontImagePath: rcFrontImagePath,
      backImagePath: rcBackImagePath,
      status: rcStatus,
    };

    this.profilePhoto = {
      imagePath: profilePhotoPath,
      status: profilePhotoStatus,
    };

    this.overallStatus = overallStatus;
    this.submittedAt = submittedAt;
    this.updatedAt = updatedAt;
  }

  toFirestore() {
    return {
      driverId: this.driverId,

      licence: this.licence,
      aadhaar: this.aadhaar,
      vehicleRC: this.vehicleRC,
      profilePhoto: this.profilePhoto,

      overallStatus: this.overallStatus,
      submittedAt: this.submittedAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromFirestore(data) {
    return new DriverDocumentModel({
      driverId: data.driverId || '',

      licenceNumber: data.licence?.number || '',
      licenceFrontImagePath: data.licence?.frontImagePath || '',
      licenceBackImagePath: data.licence?.backImagePath || '',
      licenceStatus: data.licence?.status || 'not_submitted',

      aadhaarNumber: data.aadhaar?.number || '',
      aadhaarFrontImagePath: data.aadhaar?.frontImagePath || '',
      aadhaarBackImagePath: data.aadhaar?.backImagePath || '',
      aadhaarStatus: data.aadhaar?.status || 'not_submitted',

      rcNumber: data.vehicleRC?.number || '',
      rcFrontImagePath: data.vehicleRC?.frontImagePath || '',
      rcBackImagePath: data.vehicleRC?.backImagePath || '',
      rcStatus: data.vehicleRC?.status || 'not_submitted',

      profilePhotoPath: data.profilePhoto?.imagePath || '',
      profilePhotoStatus:
        data.profilePhoto?.status || 'not_submitted',

      overallStatus: data.overallStatus || 'not_submitted',
      submittedAt: data.submittedAt || null,
      updatedAt: data.updatedAt || null,
    });
  }
}

export default DriverDocumentModel;
