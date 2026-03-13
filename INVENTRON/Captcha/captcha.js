let captchaText = "";

function generateCaptcha(){

let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
captchaText = "";

for(let i=0;i<5;i++){
captchaText += chars.charAt(Math.floor(Math.random()*chars.length));
}

document.getElementById("captcha").innerText = captchaText;

}

function verifyCaptcha(){

let userInput = document.getElementById("userInput").value;

if(userInput === captchaText){
alert("Correct CAPTCHA");
}
else{
alert("Wrong CAPTCHA");
generateCaptcha();
}

}

generateCaptcha();