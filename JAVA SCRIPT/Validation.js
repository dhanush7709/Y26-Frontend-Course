document.getElementById("studentForm")
.addEventListener("submit",function(event){
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let password = document.getElementById("password").value;
    let confirmpassword = document.getElementById("confirmpassword").value;
    let result = document.getElementById("result");

    if(name===""){
        alert("Please enter student name");
        return;
    }

    let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        alert("Please enter a valid email address");
        return;
    }

    let mobilePattern=/^[0-9]{10}$/;
    if(!mobilePattern.test(mobile)){
        alret("Password must contains at least 6 characters");
        return;
    }

    if(password.lenght<6){
        alret("Password must contains at least 6 Character");
        return;
    }

    if(password!==confirmpassword){
        alret("Password do not match");
        return;
    }

    result.style.color="green";
    result.innerHTML=
    "Registration Successful!<br>"+
    "Welcome"+name+"<br>"+
    "Email:"+email+"<br>"+
    "Mobile:"+mobile;
});