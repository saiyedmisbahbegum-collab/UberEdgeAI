class AuthUser {
  constructor({
    uid = null,
    firstName = '',
    lastName = '',
    email = '',
    phoneNo = '',
    role = 'driver',
    authProvider = 'phone',
    emailVerified = false,
    phoneVerified = false,
    accountStatus = 'pending',
    createdAt = null,
    updatedAt = null,
  } = {}) {
    this.uid = uid;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.phoneNo = phoneNo;
    this.role = role;
    this.authProvider = authProvider;
    this.emailVerified = emailVerified;
    this.phoneVerified = phoneVerified;
    this.accountStatus = accountStatus;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  toFirestore() {
    return {
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      phoneNo: this.phoneNo,
      role: this.role,
      authProvider: this.authProvider,
      emailVerified: this.emailVerified,
      phoneVerified: this.phoneVerified,
      accountStatus: this.accountStatus,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  static fromFirestore(data = {}, uid = null) {
    return new AuthUser({ ...data, uid });
  }
}

export default AuthUser;
