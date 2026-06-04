import { initializeApp } from "firebase/app";
import {getFirestore,getDoc,doc} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD0XwMcPY8prejcDy-DnEOgRYtxNc005yw",
  authDomain: "my-first-project-b3746.firebaseapp.com",
  projectId: "my-first-project-b3746",
  storageBucket: "my-first-project-b3746.firebasestorage.app",
  messagingSenderId: "616184895688",
  appId: "1:616184895688:web:c3ae524df88bd634702dfd"
};

// initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const dbRef = doc(db,"products","myid1002");
const getData = await getDoc(dbRef);

// console.log(getData.data()); // { price: '500', type: 'food', stock: 200, name: 'speed', unit: 'can' }
console.log(getData.data().name);
console.log(getData.data().type);
console.log(getData.data().price);