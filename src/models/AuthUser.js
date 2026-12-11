class AuthUser {
  constructor({
   
  }) {
    this.uid = uid;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.phoneNumber = phoneNumber;
    this.profilePhoto = profilePhoto;
    this.role = role;
    this.authProviders = authProviders;
    this.emailVerified = emailVerified;
    this.phoneVerified = phoneVerified;
    this.accountStatus = accountStatus;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  toFirestore() {
    return {
      uid: this.uid,
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      phoneNumber: this.phoneNumber,
      profilePhoto: this.profilePhoto,
      role: this.role,
      authProviders: this.authProviders,
      emailVerified: this.emailVerified,
      phoneVerified: this.phoneVerified,
      accountStatus: this.accountStatus,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromFirestore(data) {
    return new AuthUser(data);
  }
}

export default AuthUser;
