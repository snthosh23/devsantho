const ADMIN_USER = "santhosh";
const ADMIN_PASS = "admin";

/* ---------- PAGE CONTROL ---------- */
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec =>
    sec.classList.remove("active")
  );
  document.getElementById(id).classList.add("active");
}

/* ---------- ADMIN CHECK ---------- */
function checkAdmin() {
  if (sessionStorage.getItem("adminLogged") === "true") {
    showSection("create");
  } else {
    document.getElementById("loginModal").style.display = "flex";
  }
}

/* ---------- ADMIN LOGIN ---------- */
function adminLogin() {
  const u = adminUser.value.trim();
  const p = adminPass.value.trim();

  if (u === ADMIN_USER && p === ADMIN_PASS) {
    sessionStorage.setItem("adminLogged", "true");
    document.getElementById("loginModal").style.display = "none";
    showSection("create");
  } else {
    loginMsg.innerText = "❌ Invalid Admin Credentials";
  }
}

/* ---------- CREATE CERTIFICATE ---------- */
let total = 0;

function createCertificate() {
  if (sessionStorage.getItem("adminLogged") !== "true") {
    alert("Admin access required");
    return;
  }

  const name = document.getElementById("name").value.trim();
  const course = document.getElementById("course").value.trim();

  if (!name || !course) {
    createMsg.innerText = "Fill all details";
    return;
  }

  const certId = "CERT-" + Date.now();
  localStorage.setItem(certId, JSON.stringify({ name, course }));

  total++;
  document.getElementById("total").innerText = total;
  createMsg.innerText = "Certificate ID: " + certId;
}

/* ---------- VERIFY CERTIFICATE ---------- */
function verifyCertificate() {
  const data = localStorage.getItem(verifyId.value.trim());

  if (data) {
    const cert = JSON.parse(data);
    verifyMsg.innerHTML =
      "✅ Valid Certificate<br>Name: " +
      cert.name +
      "<br>Course: " +
      cert.course;
  } else {
    verifyMsg.innerText = "❌ Invalid Certificate ID";
  }
}

/* ---------- AUTO LOGIN CHECK ON LOAD ---------- */
window.onload = () => {
  if (sessionStorage.getItem("adminLogged") === "true") {
    showSection("home");
  }
};
