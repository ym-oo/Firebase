export function UiElement(divele){

    const UserInfoEle = (data)=>{

        const uid = data.uid;
        const fullname = data.displayName;
        const email = data.email;
        const photourl = data.photoURL;
        const createdtime = data.metadata.creationTime;

        // const getdate = new Date(createdtime).getDate();

        // const months = ['Jan','Feb','Mar','Apr','May',"June",'Jul','Aug','Sept','Oct','Nov',"Dec"];
        // const getmonth = new Date(createdtime).getMonth();
        // const getyear = new Date(createdtime).getFullYear();

        // const formatteddate = `${getdate} ${months[getmonth]} ${getyear}`;

        const formatteddate = dateFns.format(new Date(createdtime),"do MMM yyyy")


       
        const html = `<img src="${photourl}" width="100" alt="profileicon">
                        <p>UID : ${uid}</p>
                        <p>Name : ${fullname}</p>
                        <p>Email : ${email}</p>
                        <p>Create At : ${formatteddate}</p>`;

        divele.innerHTML = html;
    }

     return {UserInfoEle}
}