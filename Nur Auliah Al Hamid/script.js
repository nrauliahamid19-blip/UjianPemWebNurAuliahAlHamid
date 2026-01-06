// Fungsi untuk mengganti tema website
// Menambahkan atau menghapus class "alt-theme" pada elemen body
function ubahTema() {
    document.body.classList.toggle("alt-theme");
}

// Fungsi yang dijalankan saat ikon kucing diklik
// Akan memunculkan beberapa ikon love sebagai efek visual
function meong() {
    for (let i = 0; i < 6; i++) {
        buatLove();
    }
}

// Fungsi untuk membuat elemen love (hati) yang muncul di layar
function buatLove() {
    // Membuat elemen div baru
    const love = document.createElement("div");
    
    // Memberi class agar terhubung dengan animasi di CSS
    love.className = "love";
    
    // Isi elemen berupa emoji hati
    love.innerHTML = "💗";
    
    // Menentukan posisi horizontal secara acak
    love.style.left = Math.random() * window.innerWidth + "px";
    
    // Menentukan posisi vertikal awal
    love.style.bottom = "80px";

    // Menambahkan elemen love ke halaman
    document.body.appendChild(love);

    // Menghapus elemen love setelah animasi selesai
    setTimeout(() => {
        love.remove();
    }, 2000);
}
