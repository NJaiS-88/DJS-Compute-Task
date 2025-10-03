const websiteinput = document.getElementById("website-input");
const usernameinput = document.getElementById("username-input");
const passwordinput = document.getElementById("password-input");
const inputButtonSubmit = document.getElementById("input-button-submit");
const outputSection = document.getElementById("output-section");
let l=[];
let show=[];


function lock(){
    for(let i=0; i<show.length;i++){
        const edit = `${show[i].website}-eye`;
        document.getElementById(edit).addEventListener("click", () => {
            const passshow = `${show[i].website}-password`;
            const eyeshow = `${show[i].website}-eye`;
            if (show[i].showing==0){
                document.getElementById(passshow).textContent = `password: ${show[i].password}`;
                document.getElementById(eyeshow).textContent = "🔓";
                show[i].showing=1;
            }else {
                document.getElementById(passshow).textContent = `password:  ${"*".repeat(show[i].password.length)}`;
                document.getElementById(eyeshow).textContent = "🔒";
                show[i].showing=0;
            }
        });
    }   
}


function deleteclick(){
    for(let i=0; i<l.length;i++){
        
        const edit = `${l[i].website}-delete`;
        document.getElementById(edit).addEventListener("click", () => {
            localStorage.removeItem(l[i].website);
            outputshow();
        });
    }

}

function editclick(){
    for(let i=0;i<l.length;i++){
        const edit = `${l[i].website}-edit`;
        document.getElementById(edit).addEventListener("click", () => {
            const box = `${l[i].website}-box`;
            document.getElementById(box).innerHTML = `
                <div class="left-output">
                    <div class="label-for-input">Edit Website Name:</div>
                    <input id="${l[i].website}-website-edit" class="input-box-text"/>

                    <div class="label-for-input">Edit Username:</div>
                    <input id="${l[i].website}-username-edit" class="input-box-text">

                    <div class="label-for-input">Edit Password:</div>
                    <input id="${l[i].website}-password-edit" class="input-box-text">

                    <div id="${l[i].website}-input-submit-edit"class="input-button">Submit</div>
                </div>
            `
            const editweb = `${l[i].website}-website-edit`;
            const edituser = `${l[i].website}-username-edit`;
            const editpass = `${l[i].website}-password-edit`;
            document.getElementById(editweb).value = l[i].website;
            document.getElementById(edituser).value = l[i].username;
            document.getElementById(editpass).value = l[i].password;

            const editname = `${l[i].website}-input-submit-edit`;
            document.getElementById(editname).addEventListener("click", () => {
                localStorage.removeItem(`${l[i].website}`);
                let username = document.getElementById(edituser).value;
                let website = document.getElementById(editweb).value;
                let password = document.getElementById(editpass).value;

                const usepass = {
                    username: username,
                    password: btoa(password)
                };
                localStorage.setItem(`${website}`, JSON.stringify(usepass));
                outputshow();        
            });
        });
    };   
};

function outputshow(){
    l=[];
    show=[];
    for (let i=0; i<localStorage.length; i++){
        const key = localStorage.key(i);
        const value = JSON.parse(localStorage.getItem(key));
        l.push({
            website: key,
            username: value.username,
            password: atob(value.password)
        });
        show.push({
            website: key,
            password: atob(value.password),
            showing: 0
        });
    }

    outputSection.innerHTML="";
    outputSection.innerHTML=l.map(i => (`
        <div id="${i.website}-box" class="output-box">
            <div id="${i.website}" class="left-output">
                <div class="website-name">${i.website}</div>
                <div class="output-bottom">
                    <div class="username">username: ${i.username}</div>
                    <div class="inside-box-bottom">
                        <div id="${i.website}-password" class="password">password: ${"*".repeat(i.password.length)}</div>
                        <div id="${i.website}-eye" class="eye">🔒</div>
                    </div>
                </div>
            </div>
            
            <div id="${i.website}-edit" class="right-output-edit">✏️</div>
            <div id="${i.website}-delete" class="right-output-delete">🗑️</div>
        </div>`
    )).join('');
    editclick();
    deleteclick();
    lock();
};

inputButtonSubmit.addEventListener("click", () => {
    let username = usernameinput.value;
    let website = websiteinput.value;
    let password = passwordinput.value;

    const usepass = {
        username: username,
        password: btoa(password)
    };
    localStorage.setItem(`${website}`, JSON.stringify(usepass));
    usernameinput.value="";
    websiteinput.value="";
    passwordinput.value="";
    outputshow();
});

document.addEventListener("DOMContentLoaded", () => {
    outputshow();
});


