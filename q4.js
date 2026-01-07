function validateForm() {
    
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const phone = document.getElementById("phone").value;

    const nameRegex = /^[A-Za-z]{3,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!nameRegex.test(name)) {
        alert("Invalid Name");
        return false;}

    if (!emailRegex.test(email)) {
        alert("Invalid Email");
        return false;   }
   
    if (!passRegex.test(password)) {
        alert("Weak Password");
        return false; }
    if (!phoneRegex.test(phone)) {
        alert("Invalid Phone Number");
        return false;}

    alert("Form Submitted Successfully");
    return true;
}
