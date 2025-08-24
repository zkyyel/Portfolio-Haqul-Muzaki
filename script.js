// Kode untuk menu toggle (biarkan seperti adanya)
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');

        if (navLinks.classList.contains('active')) {
            menuIcon.setAttribute('data-feather', 'x');
        } else {
            menuIcon.setAttribute('data-feather', 'menu');
        }
        feather.replace();
    });

       // --- KODE ANIMASI KETIK (GANTI DENGAN YANG INI) ---

    const typedTextSpan = document.getElementById("typed-text");
    const cursorSpan = document.querySelector(".cursor");

    // DIUBAH: Teks sekarang hanya berisi string biasa, tanpa HTML
    const textArray = ["Haqul Muzaki", "Front-End Web Developer"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            // DIUBAH: Menggunakan textContent agar lebih aman
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            cursorSpan.classList.remove("typing");
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            cursorSpan.classList.remove("typing");
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            
            // DIUBAH: Logika untuk menambah/menghapus class highlight
            if (textArray[textArrayIndex] === "Haqul Muzaki") {
                typedTextSpan.classList.add("highlight");
                typedTextSpan.classList.remove("highlight-job");
            } else {
                typedTextSpan.classList.add("highlight-job");
                typedTextSpan.classList.remove("highlight");
            }

            setTimeout(type, typingDelay + 1100);
        }
    }

    // Mulai animasi saat halaman dimuat
    if (textArray.length) {
        // Inisialisasi class saat pertama kali dimuat
        if (textArray[textArrayIndex] === "Haqul Muzaki") {
            typedTextSpan.classList.add("highlight");
        }
        setTimeout(type, newTextDelay + 250);
    }
});