const firebase = require('firebase/app');
require('firebase/database');

const firebaseConfig = {
  apiKey: "AIzaSyCitGafazjwbM1WnHOF_24LNnynDaLqSzc",
  authDomain: "susmur-job-portal.firebaseapp.com",
  projectId: "susmur-job-portal",
  storageBucket: "susmur-job-portal.firebasestorage.app",
  messagingSenderId: "836838904599",
  appId: "1:836838904599:web:b476deefb9e928a0381d52",
  measurementId: "G-FM58BKB725",
  databaseURL: "https://susmur-job-portal-default-rtdb.firebaseio.com" // guessed URL
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const db = firebase.database();
db.ref('test').set('hello').then(() => {
    console.log("Write succeeded!");
    process.exit(0);
}).catch(err => {
    console.error("Write failed:", err);
    process.exit(1);
});
