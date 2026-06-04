import {getFirestore,collection,addDoc,getDocs,updateDoc,onSnapshot,deleteDoc,doc,Timestamp} from 'firebase/firestore';

const db = getFirestore();
const dbRef = collection(db,"mytasks");
//UI

const getform = document.getElementById('form');
const gettextbox = document.getElementById('textbox');
const getul = document.querySelector('.list-group');

// State

let tasks = [];

getform.addEventListener('submit',(e)=>{
    addnew();
    e.preventDefault();

    // console.log('hay');


});

getul.addEventListener('click',getclickedli);


const getdatas = async ()=>{
    try{

    // => Method 1 ( Need to Reload )
    // const docSnap = await getDocs(dbRef);
    // // console.log(docSnap);

    // docSnap.forEach(doc=>{
    //     // console.log(doc.data());

    //     let getTasks = doc.data();
    //         getTasks.id = doc.id;

    //         // console.log(getTasks);

    //         tasks.push(getTasks);
    // });

    // console.log(tasks);

    await onSnapshot(dbRef,docSnap=>{
        tasks = [];

        docSnap.forEach(doc=>{

        let getTasks = doc.data();
            getTasks.id = doc.id;
            tasks.push(getTasks);
    });

        showtaskstodom(tasks);
    });

    

    }catch(err){
        console.log("Get Data Error" , err);
    }
}

getdatas();

const showtaskstodom = (taskarrs)=>{
    getul.innerHTML = "";

    taskarrs.forEach(task=>{
        // console.log(task);

        const whenago = dateFns.formatDistance(task.created_at.toDate(), new Date(), { addSuffix: true })

        const li = document.createElement('li');

        if(task.done){
            li.classList.add("completed");
        }

        // console.log(li);

        li.appendChild(document.createTextNode(task.todo));
        li.id = task.id;
        li.classList.add("list-group-item");

        li.innerHTML +=`
                            <span>${whenago}</span>
                            <div class="action">
                                <button type="button" class="edit-btn"><i class="fa-solid fa-edit"></i></button>
                                <button type="button" class="delete-btn"><i class="fa-solid fa-trash"></i></button>
                            </div>`

        getul.appendChild(li);
    });
}


async function addnew() {
    const todotext = gettextbox.value;
    // console.log(todotext);

    if(gettextbox.getAttribute('task-id')){
        //update data

        const now = new Date();

        const dbRef = doc(db,"mytasks",gettextbox.getAttribute('task-id'));

        try{
            await updateDoc(dbRef,{
                todo:todotext,
                created_at:Timestamp.fromDate(now),
                done:false
            });

            gettextbox.value="";
            gettextbox.focus();
            gettextbox.removeAttribute("task-id");
            

        }catch(err){
            console.log("Update Data Error :", err);
        }

    }else{
        // Create data

        const now = new Date();

        try{
            await addDoc(dbRef,{
                todo:todotext,
                created_at:Timestamp.fromDate(now),
                done:false
            });

            gettextbox.value="";
            gettextbox.focus();

        }catch(err){
            console.log("Create Data Error :", err);
        }
    }
}



function getclickedli(e){
    // console.log(e.target);
    // console.log(e.target.closest('li'));
    // console.log(e.target.closest('li').getAttribute('id'));

    // console.log(e.target.className);
    // console.log(e.target.closest('button').className);

    const getid = e.target.closest('li').getAttribute('id');

    const button = e.target.closest("button");

    if(button){
        if(e.target.closest('button').className === "edit-btn"){
            edittask(getid);
        }else if(e.target.closest('button').className === "delete-btn"){
            deletetask(getid);
        }
    }else{
        donetask(getid);
    }

}

function gettaskbyid(id){
    // console.log(id);

    return tasks.find(task=>{
        return task.id === id;
    })
}

function edittask(id){
    // console.log("edit tasks id =", id);

    const task = gettaskbyid(id);
    console.log(task);
    console.log(task.todo);

    gettextbox.value = task.todo;
    gettextbox.setAttribute('task-id', task.id);
}

function deletetask(id){
    // console.log("delete tasks id =", id);

    const isconfirmed = confirm("are you sure to delete ?");

    if(isconfirmed){
        const dbRef = doc(db,"mytasks",id);
        deleteDoc(dbRef);
    }

    
}

async function donetask(id){
    // console.log("done tasks id =", id);

    const getli = document.getElementById(id);
    // console.log(getli);

    getli.classList.toggle("completed");

    const docRef = doc(db,"mytasks",id);

    try{
        await updateDoc(docRef,{
            done:getli.classList.contains('completed') ? true:false
        })
    }catch(err){
        console.log("Done Data Error", err);
        throw err;
    }
}

// Express Server Install

// npm install express      or npm install express@lastest




 