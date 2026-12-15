/* ==========================================================================
   SS IMPERIO — FIREBASE INTEGRATION BRIDGE (AUTH, FIRESTORE, STORAGE)
   ==========================================================================
   SECURITY NOTICE:
   - Never hardcode service-account private keys, admin passwords, or secret tokens here.
   - Replace FIREBASE_CONFIG placeholder strings with your Firebase Console Web App config
     (Project Settings -> Your apps -> Web app).
   - Once valid Web App keys are configured, this bridge automatically loads the official
     Firebase v10 Compat SDKs (App, Auth, Firestore, Storage) and routes authentication,
     orders, products, coupons, and image uploads to Firebase.
   - Until configured, SS IMPERIO seamlessly operates in LocalStorage Demo mode.
   ========================================================================== */

(function (global) {
  'use strict';

  const FIREBASE_CONFIG = {
    apiKey: 'YOUR_FIREBASE_API_KEY',
    authDomain: 'your-project-id.firebaseapp.com',
    projectId: 'your-project-id',
    storageBucket: 'your-project-id.appspot.com',
    messagingSenderId: 'YOUR_SENDER_ID',
    appId: 'YOUR_APP_ID'
  };

  const SDK_VERSION = '10.12.2';
  let sdkInitPromise = null;

  function hasValidConfig() {
    return (
      typeof FIREBASE_CONFIG.apiKey === 'string' &&
      FIREBASE_CONFIG.apiKey.trim() !== '' &&
      !FIREBASE_CONFIG.apiKey.includes('YOUR_FIREBASE_API_KEY') &&
      !FIREBASE_CONFIG.projectId.includes('your-project-id')
    );
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        resolve();
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(s);
    });
  }

  async function ensureFirebaseReady() {
    if (!hasValidConfig()) return false;
    if (typeof global.firebase !== 'undefined' && global.firebase.apps && global.firebase.apps.length) {
      return true;
    }
    if (!sdkInitPromise) {
      sdkInitPromise = (async () => {
        try {
          if (typeof global.firebase === 'undefined') {
            const base = `https://www.gstatic.com/firebasejs/${SDK_VERSION}`;
            await loadScript(`${base}/firebase-app-compat.js`);
            await loadScript(`${base}/firebase-auth-compat.js`);
            await loadScript(`${base}/firebase-firestore-compat.js`);
            await loadScript(`${base}/firebase-storage-compat.js`);
          }
          if (typeof global.firebase !== 'undefined' && !global.firebase.apps.length) {
            global.firebase.initializeApp(FIREBASE_CONFIG);
          }
          return typeof global.firebase !== 'undefined' && global.firebase.apps.length > 0;
        } catch (err) {
          console.warn('SS IMPERIO Firebase SDK unavailable; using LocalStorage demo fallback:', err.message);
          return false;
        }
      })();
    }
    return sdkInitPromise;
  }

  const SSFirebaseBridge = {
    config: FIREBASE_CONFIG,
    isConfigured: hasValidConfig,
    isLive: () => hasValidConfig() && typeof global.firebase !== 'undefined' && global.firebase.apps.length > 0,
    init: ensureFirebaseReady,

    async registerUser({ name, email, password }) {
      const ready = await ensureFirebaseReady();
      if (!ready) return { mode: 'localStorage-demo' };
      try {
        const cred = await global.firebase.auth().createUserWithEmailAndPassword(email, password);
        if (cred.user && name) {
          await cred.user.updateProfile({ displayName: name });
        }
        await global.firebase.firestore().collection('users').doc(cred.user.uid).set({
          uid: cred.user.uid,
          name,
          email,
          city: 'India',
          createdAt: global.firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        return { mode: 'firebase-auth', user: { uid: cred.user.uid, name, email } };
      } catch (err) {
        return { mode: 'firebase-auth', error: err.message || 'Registration failed.' };
      }
    },

    async loginUser({ email, password }) {
      const ready = await ensureFirebaseReady();
      if (!ready) return { mode: 'localStorage-demo' };
      try {
        const cred = await global.firebase.auth().signInWithEmailAndPassword(email, password);
        const snap = await global.firebase.firestore().collection('users').doc(cred.user.uid).get();
        const profile = snap.exists ? snap.data() : {};
        return {
          mode: 'firebase-auth',
          user: {
            uid: cred.user.uid,
            name: profile.name || cred.user.displayName || email.split('@')[0],
            email: cred.user.email,
            phone: profile.phone || '',
            city: profile.city || ''
          }
        };
      } catch (err) {
        return { mode: 'firebase-auth', error: err.message || 'Invalid credentials.' };
      }
    },

    async logoutUser() {
      const ready = await ensureFirebaseReady();
      if (!ready) return { mode: 'localStorage-demo' };
      try {
        await global.firebase.auth().signOut();
        return { mode: 'firebase-auth', signedOut: true };
      } catch (err) {
        return { mode: 'firebase-auth', error: err.message };
      }
    },

    async sendPasswordReset(email) {
      const ready = await ensureFirebaseReady();
      if (!ready) return { mode: 'localStorage-demo' };
      try {
        await global.firebase.auth().sendPasswordResetEmail(email);
        return { mode: 'firebase-auth', sent: true };
      } catch (err) {
        return { mode: 'firebase-auth', error: err.message || 'Unable to send password reset email.' };
      }
    },

    async syncOrder(orderRecord) {
      const ready = await ensureFirebaseReady();
      if (!ready) return { mode: 'localStorage-demo', saved: true, ref: orderRecord.ref };
      try {
        await global.firebase.firestore().collection('orders').doc(orderRecord.ref).set({
          ...orderRecord,
          updatedAt: global.firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        return { mode: 'firebase-firestore', saved: true, ref: orderRecord.ref };
      } catch (err) {
        return { mode: 'firebase-firestore', saved: false, error: err.message };
      }
    },

    async updateOrderStatus(ref, status) {
      const ready = await ensureFirebaseReady();
      if (!ready || !ref) return { mode: 'localStorage-demo' };
      try {
        await global.firebase.firestore().collection('orders').doc(ref).set({
          status,
          updatedAt: global.firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        return { mode: 'firebase-firestore', updated: true };
      } catch (err) {
        return { mode: 'firebase-firestore', error: err.message };
      }
    },

    async saveProduct(product) {
      const ready = await ensureFirebaseReady();
      if (!ready || !product || !product.id) return { mode: 'localStorage-demo' };
      try {
        await global.firebase.firestore().collection('products').doc(product.id).set({
          ...product,
          updatedAt: global.firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        return { mode: 'firebase-firestore', saved: true };
      } catch (err) {
        return { mode: 'firebase-firestore', error: err.message };
      }
    },

    async deleteProduct(productId) {
      const ready = await ensureFirebaseReady();
      if (!ready || !productId) return { mode: 'localStorage-demo' };
      try {
        await global.firebase.firestore().collection('products').doc(productId).delete();
        return { mode: 'firebase-firestore', deleted: true };
      } catch (err) {
        return { mode: 'firebase-firestore', error: err.message };
      }
    },

    async saveCoupon(code, couponData) {
      const ready = await ensureFirebaseReady();
      if (!ready || !code) return { mode: 'localStorage-demo' };
      try {
        await global.firebase.firestore().collection('coupons').doc(code).set(couponData, { merge: true });
        return { mode: 'firebase-firestore', saved: true };
      } catch (err) {
        return { mode: 'firebase-firestore', error: err.message };
      }
    },

    async uploadProductImage(file) {
      if (!file) return null;
      const ready = await ensureFirebaseReady();
      if (!ready) {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => resolve(null);
          reader.readAsDataURL(file);
        });
      }
      try {
        const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const ref = global.firebase.storage().ref(`products/${Date.now()}_${cleanName}`);
        await ref.put(file);
        return await ref.getDownloadURL();
      } catch (err) {
        console.warn('Firebase Storage upload error:', err.message);
        return null;
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (hasValidConfig()) ensureFirebaseReady();
    });
  } else if (hasValidConfig()) {
    ensureFirebaseReady();
  }

  global.SS_FIREBASE_BRIDGE = SSFirebaseBridge;
})(window);
