/* =====================
   LOCK SCREEN
===================== */
const PASSWORD = "love22";

const lockScreen = document.getElementById("lockScreen");
const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const errorText = document.getElementById("errorText");

unlockBtn.addEventListener("click", unlock);
passwordInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") unlock();
});

function unlock() {
  if (passwordInput.value === PASSWORD) {
    lockScreen.style.opacity = "0";
    lockScreen.style.pointerEvents = "none";

    setTimeout(() => {
      lockScreen.style.display = "none";
    }, 600);
  } else {
    errorText.innerText = "Password salah 💔";
    passwordInput.value = "";
  }
}

/* =====================
   DATE SETTING
===================== */
const startDate = new Date("2025-09-22");

/* =====================
   DAYS TOGETHER
===================== */
function updateDaysTogether() {
  const today = new Date();
  const diff = today - startDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  const daysEl = document.getElementById("daysTogether");
  if (daysEl) {
    daysEl.innerText = `${days} hari 💕`;
  }
}
updateDaysTogether();

/* =====================
   ANNIVERSARY COUNTDOWN (AUTO RESET)
===================== */
function getNextAnniversary() {
  const today = new Date();
  let anniversary = new Date(
    today.getFullYear(),
    startDate.getMonth(),
    startDate.getDate(),
  );

  if (anniversary < today) {
    anniversary.setFullYear(today.getFullYear() + 1);
  }

  return anniversary;
}

function updateCountdown() {
  const now = new Date();
  const anniversary = getNextAnniversary();
  const diff = anniversary - now;

  const countdownEl = document.getElementById("countdown");
  if (!countdownEl) return;

  if (diff <= 0) {
    countdownEl.innerText = "Hari ini anniversary kita 💖";
    startConfetti();
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  countdownEl.innerText = `${days} hari lagi 💞`;
}

updateCountdown();
setInterval(updateCountdown, 1000 * 60 * 60);

/* =====================
   FADE IN SECTION
===================== */
window.addEventListener("load", () => {
  document.querySelectorAll(".fade").forEach((el) => {
    el.classList.add("show");
  });
});

/* =====================
   CAROUSEL AUTO SLIDE
===================== */
const track = document.getElementById("track");
const slides = track.querySelectorAll("img");
let index = 0;

function autoSlide() {
  index = (index + 1) % slides.length;
  track.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(autoSlide, 4000);

/* =====================
   MUSIC
===================== */
const player = document.getElementById("player");
let activeCard = null;

function playMusic(card, src) {
  // stop lagu sebelumnya
  if (activeCard && activeCard !== card) {
    activeCard.classList.remove("active");
  }

  // pause kalau klik card yang sama
  if (activeCard === card && !player.paused) {
    player.pause();
    card.classList.remove("active");
    return;
  }

  activeCard = card;
  player.src = src;
  player
    .play()
    .then(() => {
      card.classList.add("active");
    })
    .catch((err) => {
      alert("Audio gagal diputar");
      console.error(err);
    });
}

document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("eventName");
  const dateInput = document.getElementById("eventDateTime");
  const placeInput = document.getElementById("eventPlace");

  const saveBtn = document.getElementById("saveEvent");
  const editBtn = document.getElementById("editEvent");
  const deleteBtn = document.getElementById("deleteEvent");
  const mapsBtn = document.getElementById("openMaps");

  const displayName = document.getElementById("displayName");
  const displayDate = document.getElementById("displayDate");
  const displayPlace = document.getElementById("displayPlace");
  const countdownText = document.getElementById("countdownText");

  let eventData = null;
  let notified = false;

  // Load data dari localStorage
  const saved = localStorage.getItem("eventData");
  if (saved) {
    eventData = JSON.parse(saved);
    renderEvent();
  }

  // Simpan acara
  saveBtn.addEventListener("click", () => {
    if (!nameInput.value || !dateInput.value || !placeInput.value) {
      alert("Lengkapi semua data 💕");
      return;
    }

    eventData = {
      name: nameInput.value.trim(),
      dateTime: dateInput.value,
      place: placeInput.value.trim(),
    };

    localStorage.setItem("eventData", JSON.stringify(eventData));
    notified = false;
    renderEvent();
    alert("Acara berhasil disimpan 💖");
  });

  // Edit acara
  editBtn.addEventListener("click", () => {
    if (!eventData) return;
    nameInput.value = eventData.name;
    dateInput.value = eventData.dateTime;
    placeInput.value = eventData.place;
  });

  // Hapus acara tanpa pindah halaman
  deleteBtn.addEventListener("click", () => {
    if (!eventData) return;

    if (confirm("Hapus acara ini?")) {
      localStorage.removeItem("eventData");
      eventData = null;

      displayName.innerText = "—";
      displayDate.innerText = "—";
      displayPlace.innerText = "—";
      countdownText.innerText = "Belum ada acara";

      nameInput.value = "";
      dateInput.value = "";
      placeInput.value = "";

      alert("Acara berhasil dihapus 💖");
    }
  });

  // Buka Google Maps
  mapsBtn.addEventListener("click", () => {
    if (!eventData) return;

    const q = encodeURIComponent(eventData.place);
    window.open(`https://www.google.com/maps/search/?api=1&query=${q}`);
  });

  // Render acara
  function renderEvent() {
    displayName.innerText = eventData.name;
    displayDate.innerText =
      "📅 " + new Date(eventData.dateTime).toLocaleString();
    displayPlace.innerText = "📍 " + eventData.place;
    updateCountdown();
  }

  // Countdown real-time
  function updateCountdown() {
    if (!eventData) return;

    const now = new Date();
    const target = new Date(eventData.dateTime);
    const diff = target - now;

    if (diff <= 0) {
      countdownText.innerText = "Hari ini acaranya 💖";
      if (!notified) {
        alert(`Hari ini ${eventData.name} 💕`);
        notified = true;
      }
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    countdownText.innerText = `${d} hari ${h} jam ${m} menit ${s} detik`;
  }

  setInterval(updateCountdown, 1000);
});
