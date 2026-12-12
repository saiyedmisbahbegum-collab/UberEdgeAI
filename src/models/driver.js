class Driver {
  constructor({
    did = null,
    authId = '',
    userId = '',
    city = '',
    vehicleType = '',
    dob = null,
    registrationStatus = 'in_progress',
    registrationReason = '',
    isProfileComplete = false,
    isAvailable = false,
    approvedAt = null,
    approvedBy = '',
    createdAt = null,
    updatedAt = null,
  } = {}) {
    this.did = did;
    this.authId = authId;
    this.userId = userId;
    this.city = city;
    this.vehicleType = vehicleType;
    this.dob = dob;
    this.registrationStatus = registrationStatus;
    this.registrationReason = registrationReason;
    this.isProfileComplete = isProfileComplete;
    this.isAvailable = isAvailable;
    this.approvedAt = approvedAt;
    this.approvedBy = approvedBy;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  toFirestore() {
    return {
      authId: this.authId,
      userId: this.userId,
      city: this.city,
      vehicleType: this.vehicleType,
      dob: this.dob,
      registrationStatus: this.registrationStatus,
      registrationReason: this.registrationReason,
      isProfileComplete: this.isProfileComplete,
      isAvailable: this.isAvailable,
      approvedAt: this.approvedAt,
      approvedBy: this.approvedBy,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromFirestore(data = {}, did = null) {
    return new Driver({ ...data, did });
  }
}

export default Driver;
