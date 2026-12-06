
// ==================================
// 1. MENU NAVIGASI RESPONSIF
// ==================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const menuTerbuka = navLinks.classList.contains("active");

    menuToggle.textContent = menuTerbuka ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", menuTerbuka);
});

// Menutup menu setelah link diklik
const semuaLink = navLinks.querySelectorAll("a");

semuaLink.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// ==================================
// 2. FORMULIR KONTAK
// ==================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    // Memeriksa data kosong
    if (!nama || !email || !pesan) {
        alert("Mohon lengkapi seluruh formulir!");
        return;
    }

    // Memeriksa format email
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!polaEmail.test(email)) {
        alert("Format email belum benar!");
        return;
    }

    // Respons simulasi
    alert(
        "Terima kasih, " + nama + "!\n\n" +
        "Pesan demo berhasil divalidasi.\n" +
        "Formulir ini belum terhubung ke layanan pengiriman pesan."
    );

    contactForm.reset();
});


// ==================================
// 3. TAHUN OTOMATIS PADA FOOTER
// ==================================

const tahunSekarang = new Date().getFullYear();

const teksFooter = document.querySelector(".footer-content p:last-child");

if (teksFooter) {
    teksFooter.textContent =
        "© " + tahunSekarang +
        " NEXORA DIGITAL. Proyek Demo.";
}

console.log("NEXORA DIGITAL berhasil dijalankan!");
