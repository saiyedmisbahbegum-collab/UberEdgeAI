export const PersistentStorageModel = ({
  uid = null,
  userCreated = false,
  driverCreated = false,
} = {}) => ({
  uid,
  userCreated: Boolean(uid && userCreated),
  driverCreated: Boolean(uid && driverCreated),
});
