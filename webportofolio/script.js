"use strict";

// Tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// Tutup menu mobile setelah tautan diklik
const menu = document.getElementById("menu");
document.querySelectorAll("#menu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Animasi bar kemampuan saat terlihat di layar
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.querySelector(".bar div").style.width = entry.target.dataset.level + "%";
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll(".skill").forEach((el) => observer.observe(el));

// Validasi formulir kontak, lalu buka aplikasi email pengguna
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
const TARGET_EMAIL = "aryabayukelana@example.com"; // ganti dengan email asli

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";
  const fields = form.querySelectorAll("input, textarea");
  let valid = true;

  fields.forEach((field) => {
    const ok = field.checkValidity() && field.value.trim() !== "";
    field.classList.toggle("is-invalid", !ok);
    field.classList.toggle("is-valid", ok);
    if (!ok) valid = false;
  });

  if (!valid) {
    status.className = "mt-3 text-danger";
    status.textContent = "Periksa kembali kolom yang ditandai merah.";
    return;
  }

  const subject = encodeURIComponent("Pesan dari portofolio: " + form.name.value.trim());
  const body = encodeURIComponent(form.message.value.trim() + "\n\nEmail pengirim: " + form.email.value.trim());
  window.location.href = `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;

  status.className = "mt-3 text-success";
  status.textContent = "Pesan siap dikirim. Aplikasi email Anda akan terbuka.";
  form.reset();
  fields.forEach((f) => f.classList.remove("is-valid", "is-invalid"));
});
