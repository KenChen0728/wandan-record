// 所有登入和雲端讀寫都集中在這裡，畫面只跟它要資料
import { firebaseConfig, BOSS } from './config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getDatabase, ref, onValue, get, update } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js';
const app = initializeApp(firebaseConfig), au = getAuth(app), db = getDatabase(app);
au.languageCode = 'zh-TW';
window.CLOUD = {
  auth: cb => onAuthStateChanged(au, u => cb(u && { uid: u.uid, email: (u.email || '').toLowerCase(), name: u.displayName || '' })),
  login: () => { const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); return signInWithPopup(au, p); },
  logout: () => signOut(au),
  isBoss: u => u.email === BOSS,
  connected: cb => onValue(ref(db, '.info/connected'), s => cb(!!s.val())),
  watch: (p, cb, err) => onValue(ref(db, p), s => cb(s.val()), err),
  get: p => get(ref(db, p)).then(s => s.val()),
  update: up => update(ref(db), up)
};
