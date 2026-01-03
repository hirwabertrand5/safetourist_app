// works with Expo Go 100%
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // skip initializeAuth for now

const firebaseConfig = {
  apiKey: 'AIzaSyBsGb8jlsTPrnf4WtSvtK5cU6eRUwRb2So',
  authDomain: 'safetourist-60d9e.firebaseapp.com',
  projectId: 'safetourist-60d9e',
  storageBucket: 'safetourist-60d9e.appspot.com',
  messagingSenderId: '672005208446',
  appId: '1:672005208446:android:f3bad5cfe5689b407b1b2f',
};

const app = initializeApp(firebaseConfig);

// ✅ This works with Expo with no issues
export const auth = getAuth(app);