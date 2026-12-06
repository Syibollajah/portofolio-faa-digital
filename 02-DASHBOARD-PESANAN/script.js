
// Mengambil elemen HTML
const formPesanan = document.getElementById("formPesanan");
const daftarPesanan = document.getElementById("daftarPesanan");
const pencarian = document.getElementById("pencarian");
const pesanKosong = document.getElementById("pesanKosong");

// Mengambil data dari penyimpanan browser
let pesanan = JSON.parse(localStorage.getItem("dataPesanan")) || [];

// Menyimpan data ke browser
function simpanData() {
    localStorage.setItem("dataPesanan", JSON.stringify(pesanan));
}

// Memperbarui statistik dashboard
function perbaruiStatistik() {
    document.getElementById("totalPesanan").textContent = pesanan.length;

    document.getElementById("totalMenunggu").textContent =
        pesanan.filter(item => item.status === "Menunggu").length;

    document.getElementById("totalDiproses").textContent =
        pesanan.filter(item => item.status === "Diproses").length;

    document.getElementById("totalSelesai").textContent =
        pesanan.filter(item => item.status === "Selesai").length;
}

// Menampilkan data pesanan
function tampilkanPesanan(keyword = "") {
    daftarPesanan.innerHTML = "";

    const hasilPencarian = pesanan.filter(item =>
        item.nama.toLowerCase().includes(keyword.toLowerCase()) ||
        item.layanan.toLowerCase().includes(keyword.toLowerCase())
    );

    pesanKosong.style.display =
        hasilPencarian.length === 0 ? "block" : "none";

    hasilPencarian.forEach(item => {
        const baris = document.createElement("tr");

        const kolomNama = document.createElement("td");
        kolomNama.textContent = item.nama;

        const kolomLayanan = document.createElement("td");
        kolomLayanan.textContent = item.layanan;

        const kolomDeskripsi = document.createElement("td");
        kolomDeskripsi.textContent = item.deskripsi;

        const kolomStatus = document.createElement("td");
        const labelStatus = document.createElement("span");

        labelStatus.className =
            "status status-" + item.status.toLowerCase();

        labelStatus.textContent = item.status;
        kolomStatus.appendChild(labelStatus);

        const kolomAksi = document.createElement("td");
        const aksi = document.createElement("div");
        aksi.className = "aksi";

        const tombolStatus = document.createElement("button");
        tombolStatus.textContent = "Ubah Status";
        tombolStatus.addEventListener("click", () => {
            ubahStatus(item.id);
        });

        const tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";
        tombolHapus.className = "btn-hapus";
        tombolHapus.addEventListener("click", () => {
            hapusPesanan(item.id);
        });

        aksi.append(tombolStatus, tombolHapus);
        kolomAksi.appendChild(aksi);

        baris.append(
            kolomNama,
            kolomLayanan,
            kolomDeskripsi,
            kolomStatus,
            kolomAksi
        );

        daftarPesanan.appendChild(baris);
    });

    perbaruiStatistik();
}

// Menambahkan pesanan baru
formPesanan.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const layanan = document.getElementById("layanan").value.trim();
    const deskripsi = document.getElementById("deskripsi").value.trim();

    if (!nama || !layanan || !deskripsi) {
        alert("Mohon lengkapi semua data!");
        return;
    }

    const pesananBaru = {
        id: Date.now(),
        nama: nama,
        layanan: layanan,
        deskripsi: deskripsi,
        status: "Menunggu"
    };

    pesanan.push(pesananBaru);

    simpanData();
    tampilkanPesanan(pencarian.value);

    formPesanan.reset();

    alert("Pesanan berhasil ditambahkan!");
});

// Mengubah status pesanan
function ubahStatus(id) {
    const data = pesanan.find(item => item.id === id);

    if (!data) return;

    const daftarStatus = ["Menunggu", "Diproses", "Selesai"];
    const indeksSekarang = daftarStatus.indexOf(data.status);

    data.status = daftarStatus[
        (indeksSekarang + 1) % daftarStatus.length
    ];

    simpanData();
    tampilkanPesanan(pencarian.value);
}

// Menghapus pesanan
function hapusPesanan(id) {
    const konfirmasi = confirm(
        "Apakah kamu yakin ingin menghapus pesanan ini?"
    );

    if (!konfirmasi) return;

    pesanan = pesanan.filter(item => item.id !== id);

    simpanData();
    tampilkanPesanan(pencarian.value);
}

// Fitur pencarian
pencarian.addEventListener("input", function() {
    tampilkanPesanan(this.value);
});

// Menampilkan data ketika halaman pertama dibuka
tampilkanPesanan();
