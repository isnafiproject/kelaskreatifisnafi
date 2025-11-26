// Tunggu hingga seluruh konten HTML selesai dimuat
document.addEventListener('DOMContentLoaded', function() {

    // 1. Ambil Elemen dari DOM
    const navToggle = document.querySelector('.nav-toggle'); // Tombol hamburger
    const navLinks = document.querySelector('.nav-links');   // Daftar <ul> tautan

    // 2. Tambahkan Event Listener pada Tombol Toggle
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            // 3. Toggle (Menambah/Menghapus) Kelas 'active'
            // CSS pada langkah 2 telah mengatur bahwa kelas .nav-links.active akan ditampilkan
            navLinks.classList.toggle('active');

            // Opsional: Mengubah ikon hamburger menjadi X atau sebaliknya (UI/UX)
            // if (navLinks.classList.contains('active')) {
            //     navToggle.innerHTML = '&times;'; // Simbol X
            // } else {
            //     navToggle.innerHTML = '&#9776;'; // Simbol Hamburger
            // }
        });
    }

    // Penanganan Scroll (Opsional namun direkomendasikan untuk UX)
    // Membuat header/navbar menjadi sedikit berbeda saat di-scroll
    const header = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) { // Jika sudah scroll lebih dari 50px
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Catatan: Efek styling untuk kelas .scrolled harus ditambahkan di file CSS
});