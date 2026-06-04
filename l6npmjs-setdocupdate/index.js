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
//     name:"deedo",
//     type:"food",
//     price:"300"
// });

// setDoc(doc(db,"products","myid1001"),{
//     name:"deedo",
//     type:"food",
//     price:"300"
// }).then(()=>{
//     console.log('Create Successfully');
// }).catch(err=>console.log(err));

// setDoc(doc(db,"products","dFIoYTrKHvebnhg9IFM8"),{
//     name:"cocacola",
//     type:"food",
//     price:"300"
// }).then(()=>{
//     console.log('Create Successfully');
// }).catch(err=>console.log(err));


// => Before Marge

// setDoc(doc(db,"products","myid1002"),{
//     name:"speed",
//     type:"food",
//     price:"500",
//     unit:"can"
// }).catch(err=>console.log(err));

// setDoc(doc(db,"products","myid1002"),{
//     name:"speed",
//     type:"food",
//     price:"500",
//     unit:"can"
// }).then(()=>{
//     console.log("Update Successfully");
// }).catch(err=>console.log(err));

// setDoc(doc(db,"products","myid1002"),{
// }).then(()=>{
//     console.log("Update Successfully");
// }).catch(err=>console.log(err));

// => After Marge

// setDoc(doc(db,"products","myid1002"),{
//     name:"speed",
//     type:"food",
//     price:"500",
//     unit:"can"
// }).then(()=>{
//     console.log("Update Successfully");
// }).catch(err=>console.log(err));

// setDoc(doc(db,"products","myid1002"),{
// },{merge:true}).then(()=>{
//     console.log("Update Successfully");
// }).catch(err=>console.log(err));

// Before Merge

// setDoc(doc(db,"products","myid1002"),{
//     name:"speed",
//     type:"food",
//     price:"500",
//     unit:"can"
// }).then(()=>{
//     console.log("Update Successfully");
// }).catch(err=>console.log(err));

//  After Merge 

// setDoc(doc(db,"products","myid1002"),{
//     name:"deedo"
   
// },{merge:true}).then(()=>{
//     console.log("Update Successfully");
// }).catch(err=>console.log(err));


//  Before Merge 

// setDoc(doc(db,"products","myid1002"),{
//     stock:200
   
// }).then(()=>{
//     console.log("Update Successfully");
// }).catch(err=>console.log(err));

//  After Merge 

// setDoc(doc(db,"products","myid1002"),{
//    name:"speed",
//     type:"food",
//     price:"500",
//     unit:"can"
   
// },{merge:true}).then(()=>{
//     console.log("Update Successfully");
// }).catch(err=>console.log(err));







