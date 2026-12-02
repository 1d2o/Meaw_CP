/**
 * Optional Firebase Configuration for Cloud Sync (Firestore)
 * 
 * - Leave `window.MAEW_FIREBASE_CONFIG = null` to use browser localStorage (works offline/locally).
 * - To enable online Cloud Sync across all devices, paste your Firebase project's config object below.
 */
window.MAEW_FIREBASE_CONFIG = {
    apiKey: "AIzaSyDdR3aVN29auNY84Hr0bzRboPmeemvMQ-I",
    authDomain: "maew-cosplay-154b1.firebaseapp.com",
    projectId: "maew-cosplay-154b1",
    storageBucket: "maew-cosplay-154b1.firebasestorage.app",
    messagingSenderId: "687164381362",
    appId: "1:687164381362:web:93b0a03d435d69d090d1ab",
    measurementId: "G-PDZFY0FCBF"
};

/**
 * Optional 2FA Secret (Base32) for Authenticator App (Google Authenticator / Authy)
 * When set here, 2FA is enforced on every login and cannot be disabled from the web UI.
 */
window.MAEW_ADMIN_TOTP_SECRET = "";

/* Example:
window.MAEW_FIREBASE_CONFIG = {
    apiKey: "YOUR_API_KEY",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};
*/
