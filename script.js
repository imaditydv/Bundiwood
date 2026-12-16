
// =====================================
// BUNDIWOOD CINEMA - WEBSITE JAVASCRIPT
// =====================================

// VIDEO DATA
const videos = [
  {
    id: "bRq8uNzwLV8",
    title: "Featured Film 01",
    category: "CINEMATIC VIDEO"
  },
  {
    id: "UHJa9pdKWkE",
    title: "Featured Film 02",
    category: "ORIGINAL SHORT FILM"
  },
  {
    id: "hv4BKTqY6Vo",
    title: "Featured Film 03",
    category: "ORIGINAL SHORT FILM"
  },
  {
    id: "i5djFUZn7Es",
    title: "2 Cup Chai",
    category: "ORIGINAL SHORT FILM"
  }
];

// =====================================
// GENERATE FILM CARDS
// =====================================

const filmGrid = document.getElementById("filmGrid");

videos.forEach((video, index) => {
  const card = document.createElement("article");
  card.className = "film-card reveal";

  const thumbnail = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
  const youtubeLink = `https://www.youtube.com/watch?v=${video.id}`;

  card.innerHTML = `
    <a href="${youtubeLink}" target="_blank" rel="noopener"
       class="film-thumb" aria-label="Watch ${video.title}">
      <img
        src="${thumbnail}"
        alt="${video.title} thumbnail"
        loading="lazy"
        onerror="this.style.display='none'"
      >
      <span class="film-play">▶</span>
    </a>

    <div class="film-info">
      <span class="film-category">${video.category}</span>
      <h3>${video.title}</h3>
      <p>Discover the story and experience the world of Bundiwood Cinema.</p>
      <a class="film-link" href="${youtubeLink}"
         target="_blank" rel="noopener">
        Watch on YouTube ↗
      </a>
    </div>
  `;

  filmGrid.appendChild(card);
});

// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// =====================================
// VIDEO POPUP
// =====================================

const videoModal = document.getElementById("videoModal");
const videoFrame = document.getElementById("videoFrame");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");

function openVideo(videoId) {
  videoFrame.src =
    `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;

  videoModal.classList.add("active");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeVideo() {
  videoModal.classList.remove("active");
  videoModal.setAttribute("aria-hidden", "true");
  videoFrame.src = "";
  document.body.style.overflow = "";
}

document.querySelectorAll(".film-thumb").forEach((thumbnail, index) => {
  thumbnail.addEventListener("click", event => {
    event.preventDefault();
    openVideo(videos[index].id);
  });
});

modalClose.addEventListener("click", closeVideo);
modalBackdrop.addEventListener("click", closeVideo);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeVideo();
  }
});

// =====================================
// SCROLL REVEAL ANIMATIONS
// =====================================

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// =====================================
// FOOTER YEAR
// =====================================

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// =====================================
// LOGO ERROR CHECK
// =====================================

document.querySelectorAll(".brand-logo, .art-card img").forEach(img => {
  img.addEventListener("error", () => {
    console.error("Logo not found. Check: asset/logo.jpeg");
  });
});

console.log("Bundiwood Cinema website loaded successfully.");
