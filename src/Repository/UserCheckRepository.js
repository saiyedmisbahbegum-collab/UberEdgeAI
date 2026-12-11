import {doc, getDoc,} from '@react-native-firebase/firestore';
import { db } from '../../firebase';

class UserCheckRepository {

  async userCheckExists(uid) {
    try {
       console.log("UserCheckRepository in userCheckExists");
      const userRef = doc(db, 'users', uid);
      const userSnapshot = await getDoc(userRef);

      if (userSnapshot.exists()) {
        console.log("UserCheckRepository user exist");
        return {
          success: true,
          exists: true,
          userData: userSnapshot.data(),
        };
      }
      console.log("UserCheckRepository user not exist");
      return {
        success: true,
        exists: false,
        userData: null,
      };

    } catch (error) {
      console.error('Check User Error:', error);

      return {
        success: false,
        exists: false,
        message: error.message,
      };
    }
  }
}

export default new UserCheckRepository();
