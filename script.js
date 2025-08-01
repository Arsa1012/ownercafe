
let loginAttempts = 0;

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const errorMsg = document.getElementById("error");

  if (loginAttempts >= 3) {
    errorMsg.textContent = "Terlalu banyak percobaan. Akses diblokir!";
    return;
  }

  if (user === "admin" && pass === "kafe123") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    errorMsg.textContent = "";
    loginAttempts = 0;
  } else {
    loginAttempts++;
    errorMsg.textContent = `Login gagal (${loginAttempts}/3)`;
  }
}

function logout() {
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("error").textContent = "";
}

function showMenu(menu) {
  const menuNames = {
    menu: "Menu Makanan & Minuman",
    transaksi: "Transaksi",
    stok: "Stok Bahan Baku",
    karyawan: "Data Karyawan",
    statistik: "Statistik Harian"
  };
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("menuContent").style.display = "block";
  document.getElementById("menuTitle").textContent = menuNames[menu];
  document.getElementById("menuName").textContent = menuNames[menu];
}

function backToDashboard() {
  document.getElementById("menuContent").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
}
