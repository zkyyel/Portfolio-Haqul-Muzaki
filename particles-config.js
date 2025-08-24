/* Konfigurasi particles.js */
particlesJS("particles-js", {
  particles: {
    number: {
      value: 80, // Jumlah partikel
      density: {
        enable: true,
        value_area: 800,
      },
    },
    color: {
      value: "#2575fc", // Warna partikel
    },
    shape: {
      type: "circle",
    },
    opacity: {
      value: 0.5,
      random: false,
      anim: {
        enable: false,
      },
    },
    size: {
      value: 3, // Ukuran partikel
      random: true,
      anim: {
        enable: false,
      },
    },
    line_linked: {
      enable: true,
      distance: 150, // Jarak maksimal untuk garis menyambung
      color: "#6a11cb", // Warna garis
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 4, // Kecepatan gerak partikel
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false,
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: true,
        mode: "repulse", // Partikel akan menjauh dari mouse
      },
      onclick: {
        enable: true,
        mode: "push", // Menambah partikel baru saat diklik
      },
      resize: true,
    },
    modes: {
      repulse: {
        distance: 100,
        duration: 0.4,
      },
      push: {
        particles_nb: 4,
      },
    },
  },
  retina_detect: true,
});