import { initializeApp } from "firebase/app";
import {getFirestore,  addDoc, collection } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD0XwMcPY8prejcDy-DnEOgRYtxNc005yw",
  authDomain: "my-first-project-b3746.firebaseapp.com",
  projectId: "my-first-project-b3746",
  storageBucket: "my-first-project-b3746.firebasestorage.app",
  messagingSenderId: "616184895688",
  appId: "1:616184895688:web:c3ae524df88bd634702dfd"
};

const app = initializeApp(firebaseConfig);
// console.log(app);
// console.log("server is working");

const db = getFirestore(app);
// console.log(db);

// addDoc(collection(db,"users"),{
//     name:"aung aung",
//     city:"Bago",
//     age:40
// });


// display auto generated id ! after data set

addDoc(collection(db,"users"),{
    name:"su su",
    city:"Bago",
    age:40
}).then(docRef=>{
  console.log(docRef.id);
}).catch(err=>{
  console.log(err);
});

