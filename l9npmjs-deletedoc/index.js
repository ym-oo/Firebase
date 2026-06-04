import { initializeApp } from "firebase/app";
import {getFirestore,deleteDoc,doc} from "firebase/firestore";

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

// const dbRef = doc(db,"products",'myid1001');
// deleteDoc(dbRef);

const dbRef = doc(db,"products",'dFIoYTrKHvebnhg9IFM8');
deleteDoc(dbRef).then(()=>{
    console.log("delete successfully");
}).catch(err=>console.log(err));
