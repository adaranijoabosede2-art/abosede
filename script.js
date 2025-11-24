
document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.querySelector("#loginForm");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        //Basic validation
        if (!email || !password){
            alert("please fill out all the fields");
            return;
        }
        const userData = {
        email: email.value,
        password: password.value,
    };
         try {
        const res = await fetch("http://localhost:2000/api/login",{
        method: "POST",
        credentials:"include",
        headers: {
            "content-Type": "application/json",
    },
    body: JSON.stringify(userData),
    })
    const result = await res.json()
    if(!res.ok){
        alert(result.message || "login failed")
        return;
    }
    alert("account login successfully");
    window.location.href = "login.html";
} catch (error) {
    console.error(error);
    alert("Error connecting to the backend");
}   
})
});
