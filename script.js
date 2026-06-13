let currentRole = "";

function login() {

    let user = document.getElementById("username").value;

    if (user === "admin") {
        currentRole = "Admin";
    } else {
        currentRole = "User";
    }

    document.getElementById("role").innerHTML =
        "Role : " + currentRole;
}

function accessFile() {

    if (currentRole === "Admin") {
        document.getElementById("result").innerHTML =
            "Access Granted to Cloud Storage";
    } else {
        document.getElementById("result").innerHTML =
            "Access Denied";
    }
}