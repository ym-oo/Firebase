import {auth} from "./firebase.js";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { signInWithEmailAndPassword } from "firebase/auth";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { sendPasswordResetEmail } from "firebase/auth";
import { onAuthStateChanged } from "firebase/auth";
import { signOut } from "firebase/auth";

export function Authorize(){

    

    //Sign Up
    const registerUser = async (fullname,email,password)=>{

        const defaultprofileimg = "https://e7.pngegg.com/pngimages/340/946/png-clipart-avatar-user-computer-icons-software-developer-avatar-child-face-thumbnail.png"
        try{
            const userCredential = await createUserWithEmailAndPassword(auth,email,password);
            const user = userCredential.user;

            // console.log(user);

            await updateProfile(user,{
                displayName:fullname,
                photoURL: defaultprofileimg
            }).then(()=>{
                // Redirect to index.html
                window.location.href="../profile.html";
            })

        }catch(err){
            console.log("Error registering users : ", err);
        }
    }

    //Log In

    const loginUser = (email,password)=>{
        signInWithEmailAndPassword(auth,email,password)
            .then(()=>{
                // Redirect to index.html
                window.location.href="../profile.html";
            }).catch((err)=>{
                console.error("Error Logging in : ", err.message);
            });
    }

    //Log Out

    const logoutUser = ()=>{

        signOut(auth)
            .then(()=>{
                window.location.href = "../signin.html";
            }).catch((err)=>{
                console.error("Error Logging out = ", err.message);
            });
        
    }

    //Reset Password
    const resetPassword = async (email,msg)=>{
        try{
            await sendPasswordResetEmail(auth,email);

            msg.textContent = "Password reset email sent. Please check your inbox";
            msg.style.color = "green";
            msg.style.fontSize = "11px";
        }catch(err){
            console.log("Error sending password reset email = ", err.message);

            msg.textContent = `Error : ${err.message}`;
            msg.style.color = "red";
            msg.style.fontSize = "11px";

        }
    }

    //Google Sign In

    const googleLogin = ()=>{
        const provider = new GoogleAuthProvider();
        
        signInWithPopup(auth,provider)
            .then(()=>{
                window.location.href = "../profile.html";
            }).catch((err)=>{
                console.error("Error Google Logging in = ", err.message);
            });

    }

    //Auth Check
    const isLoggedin = ()=>{
        
        onAuthStateChanged(auth,(userdata)=>{

            if(userdata){
                return true;
            }else{
                window.location.href = "../signin.html";
            }


        });
    }

    //Get User Info

    const getUser = (callback)=>{
        onAuthStateChanged(auth,(userdata)=>{
            if(userdata){
                callback(userdata);
            }
        })

        // callback("hello sir");
    }


    return {registerUser,loginUser,logoutUser,resetPassword,googleLogin,isLoggedin,getUser};
}