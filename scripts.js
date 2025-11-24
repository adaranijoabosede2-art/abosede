
document.addEventListener("DOMContentLoaded", () => {

    const createAcctform = document.querySelector("form");
    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const age = document.getElementById("age");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    
    createAcctform.addEventListener("submit", async (e) => {
        e.preventDefault();

        //Basic validation
        if (!firstName || !lastName || !email || !password || !age){
            alert("please fill out all the fields");
            return;
        }
        const userData = {
        firstName: firstName.value,
        lastName: lastName.value,
        age: age.value,
        email: email.value,
        password: password.value,
    };
         try {
        const res = await fetch("http://localhost:2000/api/create-account",{
        method: "POST",
        
        headers: {
            "content-Type": "application/json",
    },
    body: JSON.stringify(userData),
    })
    const result = await res.json()
    if(!res.ok){
        alert(result.message || "sign up failed")
        return;
    }
    alert("account created successfully");
    window.location.href = "login.html";
} catch (error) {
    console.error(error);
    alert("Error connecting to the backend");
}   
})
});
