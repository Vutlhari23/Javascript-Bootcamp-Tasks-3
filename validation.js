

function submitForm(){


    const email= document.getElementById("email").value;
    const username=document.getElementById("username").value;
    const passKey =document.getElementById("passKey").value;
    const errorMessage= document.getElementById("errorMessage");
    console.log(email);
    console.log(username);
    console.log(passKey);
    timerId;


    if
    (!validatePattern(email)){
       errorMessage.textContent="The email is not correct" ;
    }
}



function validatePattern( email){
        let isvalid = false;
        for (let x=0;x<email.length; x++){
            if(email[x]===("@")){
                isvalid=true;


            }
            if(email[x]===(".")){
                isvalid=true;
            }
            if (email[0]==="@" || email[email.length-1]==="@"){
                isvalid=false;


            }if (email[0]==="." || email[email.length-1]==="."){
                isvalid=false;
            }


        }return isvalid;

}
function validatePassword(passkey ='abc') {

    let isPasswordValid = true;


        if (passkey.length< 8) {
            isPasswordValid = false;

        }
        return isPasswordValid;
}
window.onload(()=>{
  // Schedule the timer
    const timerId = setTimeout(() => {
        document.getElementById("verificationBtn").disabled = false;
    }, 5000);

// Cancel the timer immediately
    clearTimeout(timerId);

})
{

}