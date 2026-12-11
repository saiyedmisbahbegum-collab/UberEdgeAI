class Driver {
  constructor({
    uid,
    did,
    preferredCityId,
    vehicleId,
    dateOfBirth = null,
    registrationStatus = 'pending',
    isProfileComplete = false,
    isAvailable = false,
    approvedAt = null,
    approvedBy = null,
    createdAt,
    updatedAt,
  }) {
    this.uid = uid;
    this.did = did;
    this.preferredCityId = preferredCityId;
    this.vehicleId = vehicleId;
    this.dateOfBirth = dateOfBirth;
    this.registrationStatus = registrationStatus;
    this.isProfileComplete = isProfileComplete;
    this.isAvailable = isAvailable;
    this.approvedAt = approvedAt;
    this.approvedBy = approvedBy;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  toFirestore() {
    return {
      uid: this.uid,
      did: this.did,
      preferredCityId: this.preferredCityId,
      vehicleId: this.vehicleId,
      dateOfBirth: this.dateOfBirth,
      registrationStatus: this.registrationStatus,
      isProfileComplete: this.isProfileComplete,
      isAvailable: this.isAvailable,
      approvedAt: this.approvedAt,
      approvedBy: this.approvedBy,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromFirestore(data) {
    return new Driver(data);
  }
}

export default Driver;
