const form = document.getElementById("studentForm");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const department = document.getElementById("department").value.trim();
    const year = document.getElementById("year").value.trim();
    const dob = document.getElementById("dob").value;
    if (!name || !roll || !email || !mobile ||
        !department || !year || !dob) {
        alert("Please fill all fields!");
        return;
    }
    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Enter a valid 10-digit mobile number!");
        return;
    }
    alert(
        "Student Registration Successful!\n\n" +
        "Name: " + name +
        "\nRoll Number: " + roll +
        "\nEmail: " + email +
        "\nMobile: " + mobile +
        "\nDepartment: " + department +
        "\nYear: " + year +
        "\nDate of Birth: " + dob
    );
    form.reset();
});