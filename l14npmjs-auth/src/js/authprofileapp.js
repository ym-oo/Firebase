import {Authorize} from "./authorize.js";
import {UiElement} from "./uielement.js";

//UI
const userinfodiv = document.getElementById('userinfo');
const logoutbtn =document.getElementById('logoutbtn');



// Get info & Render
const authorize = Authorize();

//UiElement Instance
const uiele = UiElement(userinfodiv);

authorize.getUser((data)=>{
    // console.log(data);

    uiele.UserInfoEle(data);
});


//Logout
logoutbtn.addEventListener('click',()=>{
    const {logoutUser} = Authorize();
    logoutUser();


});