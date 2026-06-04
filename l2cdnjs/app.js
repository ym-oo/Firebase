
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyD0XwMcPY8prejcDy-DnEOgRYtxNc005yw",
    authDomain: "my-first-project-b3746.firebaseapp.com",
    projectId: "my-first-project-b3746",
    storageBucket: "my-first-project-b3746.firebasestorage.app",
    messagingSenderId: "616184895688",
    appId: "1:616184895688:web:c3ae524df88bd634702dfd"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  console.log(app);
  console.log('i am working');