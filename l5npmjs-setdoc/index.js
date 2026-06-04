import { initializeApp } from "firebase/app";
import {getFirestore,setDoc,doc, collection} from "firebase/firestore";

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

// console.log(db);

// setDoc(doc(db,"products","myid1001"),{
//     name:"shark",
//     type:"food",
//     price:"2500"
// });


// setDoc(doc(db,"products","myid1002"),{
//     name:"sponsor",
//     type:"food",
//     price:"1500"
// }).then(()=>{
//   console.log("creat sucessful");
// }).catch(error =>console.log(error));

// setDoc(doc(db,"products","myid1003"),{
//     name:"sponsor",
//     type:"food",
//     price:"1500"
// }).then((docRef)=>{
//   console.log("creat sucessful");
//   console.log(docRef.id); // error
// }).catch(error =>console.log(error));

// setDoc(doc(collection(db,"products"),"myid1004"),{
//     name:"firedragon",
//     type:"food",
//     price:"1000"
// }).then((docRef)=>{
//   console.log("creat sucessful");
// }).catch(error =>console.log(error));

setDoc(doc(collection(db,"products")),{
    name:"deedo",
    type:"food",
    price:"500"
}).then((docRef)=>{
  console.log("creat sucessful");
}).catch(error =>console.log(error));

