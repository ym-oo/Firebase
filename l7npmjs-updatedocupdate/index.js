import { initializeApp } from "firebase/app";
import {getFirestore,doc,updateDoc} from "firebase/firestore";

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

// updateDoc(doc(db,"products","myid1001"),{
//     name:"High"
// }).then(()=>{
//     console.log("Update Successfully");
// }).catch(error=>{
//     console.log(error);
// });


// updateDoc(doc(db,"products","myid1001"),{
//     price:"2500"
// });

// updateDoc(doc(db,"products","myid1001"),{
//     price:"3000",
//     unit:"can"
// });


// const dbRef = doc(db,"products","myid1001");
// const data = {
//     name : "Deedo"
// }

// updateDoc(dbRef,data);

const dbRef = doc(db,"products","myid1001");
const data = {
    name : "BabyMind",
    type:"Non-food",
    price:"20000",
    unit:"bot",
    init:""
}

updateDoc(dbRef,data);