const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  menuBtn.textContent = mobileMenu.classList.contains("hidden") ? "☰" : "N";
});

const counters = document.querySelectorAll(".counter");

const runCounter = () => {
  counters.forEach((counter) => {
    counter.innerText = "0";
    const updateCounter = () => {
      const target = +counter.getAttribute("data-target");
      const current = +counter.innerText;
      const increment = target / 200; // semakin besar pembaginya, semakin lambat

      if (current < target) {
        counter.innerText = `${Math.ceil(current + increment)}`;
        setTimeout(updateCounter, 10); // ubah angka ini untuk kecepatan animasi
      } else {
        counter.innerText = target; // pastikan berhenti tepat di target
      }
    };
    updateCounter();
  });
};

// Jalankan animasi hanya sekali ketika elemen muncul di layar
const section = document.querySelector("section");
const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    runCounter();
    observer.unobserve(section); // hentikan pengamatan setelah dijalankan sekali
  }
});
observer.observe(section);

const openLogin = document.getElementById("login");
const closeLogin = document.getElementById("close");
const popup = document.getElementById("cardNya");

openLogin.addEventListener("click", () => {
  popup.classList.toggle("hidden");
});

closeLogin.addEventListener("click", () => {
  popup.classList.toggle("hidden");
});

// cara close jika di klik di luar cardnya
window.addEventListener("click", (e) => {
  if (e.target === popup) {
    // jika yang di bagian belakangnya/background nya
    popup.classList.add("hidden");
  }
});

const form = document.getElementById("loginForm");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Cegah reload halaman

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("Username dan password harus diisi!");
    return;
  }

  // Contoh simulasi login
  if (username === "admin" && password === "1234") {
    alert("Login berhasil!");
    form.submit();
    // bisa arahkan ke halaman lain:
    // window.location.href = 'dashboard.html';
  } else {
    alert("Username atau password salah.");
  }
});

const openSignup = document.getElementById("SignUp");
const closeSignUp = document.getElementById("close2");
const popup2 = document.getElementById("cardNya2");

openSignup.addEventListener("click", () => {
  popup2.classList.toggle("hidden");
})

closeSignUp.addEventListener("click", () => {
  popup2.classList.toggle("hidden");
});

// cara close jika di klik di luar cardnya
window.addEventListener("click", (e) => {
  if (e.target === popup2) {
    // jika yang di bagian belakangnya/background nya
    popup2.classList.add("hidden");
  }
});




