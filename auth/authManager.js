import { getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut as _signOut,
  createUserWithEmailAndPassword,
  updateProfile,
  initializeAuth,
  getReactNativePersistence,
  onAuthStateChanged,
} from 'firebase/auth';
import { firebaseConfig } from '../Secrets';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

let app, auth;
const apps = getApps();
if (apps.length == 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = apps[0];
}
const db = getFirestore(app);

// initialize auth
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
  });
} catch (error) {
  auth = getAuth(app);
}



const signIn = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    throw error;
  }
}


const signOut = async () => {
  try {
    await _signOut(auth);
  }
  catch (error) {
    throw error;
  }

}


const signUp = async (email, password, username) => {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(userCred.user, { displayName: username });
  
  await setDoc(doc(db, 'users', userCred.user.uid), {
    displayName: username,
    email,
  });

  return userCred.user;
};


const getAuthUser = () => {
  return auth.currentUser;
}

async function getAllUsers() {
  const querySnapshot = await getDocs(collection(db, "users"));
  const users = querySnapshot.docs.map(doc => ({
    uid: doc.id,
    ...doc.data()
  }));
  return users;
}


const subscribeToAuthChanges = (navigation) => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      console.log('signed in! user:', user);
      navigation.navigate('Home');
    } else {
      console.log('user is signed out!');
      navigation.navigate('Login');
    }
  })
}


export { signIn, signOut, signUp, getAuthUser, subscribeToAuthChanges, getAllUsers }