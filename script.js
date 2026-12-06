
// ======================================
// 1. NAVIGASI RESPONSIF
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const menuTerbuka = navLinks.classList.contains("active");

    menuToggle.textContent = menuTerbuka ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", menuTerbuka);
});

// Menutup menu setelah tautan diklik
const semuaLink = navLinks.querySelectorAll("a");

semuaLink.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// ======================================
// 2. FORMULIR KONTAK
// ======================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    if (!nama || !email || !pesan) {
        alert("Mohon lengkapi semua formulir!");
        return;
    }

    // Validasi format email
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!polaEmail.test(email)) {
        alert("Masukkan alamat email dengan format yang benar!");
        return;
    }

    alert(
        "Terima kasih, " + nama + "!\n\n" +
        "Pesan demo berhasil divalidasi.\n" +
        "Formulir ini belum terhubung ke server."
    );

    contactForm.reset();
});


// ======================================
// 3. TAHUN FOOTER OTOMATIS
// ======================================

const copyright = document.getElementById("copyright");

if (copyright) {
    copyright.textContent =
        "© " + new Date().getFullYear() +
        " FAA DIGITAL. Seluruh hak cipta dilindungi.";
}


// ======================================
// 4. PESAN DI CONSOLE
// ======================================

console.log("FAA DIGITAL Portfolio berhasil dijalankan!");
console.log("Website siap untuk pengujian.");
