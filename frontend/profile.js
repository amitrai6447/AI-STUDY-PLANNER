const userId = localStorage.getItem("userId");

if (!userId) {
  window.location.href = "login.html";
}

document.getElementById("userId").innerText = userId;

function goBack() {
  window.location.href = "dashboard.html";
}

function logout() {
  localStorage.removeItem("userId");
  window.location.href = "login.html";
}
