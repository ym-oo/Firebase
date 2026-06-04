import { initializeApp } from "firebase/app";
import {getFirestore,doc,updateDoc,deleteField} from "firebase/firestore";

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

const dbRef = doc(db,"products","myid1001");

// updateDoc(dbRef,{
//     name:"deedo",
//     type:"food",
//     price:"2000"

// });

updateDoc(dbRef,{
    init:deleteField(),
    unit:deleteField()
});

updateDoc(dbRef,{
    name:deleteField()
}).then(()=>{
    console.log("Delete Successfully");
}).catch(err=>console.log(err));