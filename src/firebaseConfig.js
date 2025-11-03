import firebase from 'firebase/app';
import 'firebase/firestore';
import 'firebase/functions';

const firebaseConfig = {
  apiKey: "AIzaSyDCqV3esp1r05pPhU3tpFfpyWa_lnLLw5I",
  authDomain: "project-management-a63f1.firebaseapp.com",
  projectId: "project-management-a63f1",
  storageBucket: "project-management-a63f1.appspot.com",
  messagingSenderId: "1036225446273",
  appId: "1:1036225446273:web:84057eb40fe38b8deb2880",
  measurementId: "G-12XBSG9DKW",
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const db = firebase.firestore();
const functions = firebase.functions(); 

export { db, functions };