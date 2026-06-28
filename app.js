const contactForm = document.querySelector(".contact-form");
const elemenNama = document.getElementById("input-nama");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const namaUser = elemenNama.value;
  localStorage.setItem("pengunjungTerakhir", namaUser);
  alert(`Halo ${namaUser}, pesan anda berhasil terkirim!`);
  contactForm.reset();
});

const panggilNama = localStorage.getItem("pengunjungTerakhir");

if (panggilNama !== null) {
  alert(`Selamat datang kembali, ${panggilNama}`);
}