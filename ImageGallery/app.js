const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    title: "Sunlit Forest Trail",
    category: "nature",
  },
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    title: "Mountain Peaks at Dawn",
    category: "nature",
  },
  {
    src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80",
    title: "Calm Lake Reflection",
    category: "nature",
  },
  {
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    title: "Scenic Waterfall",
    category: "nature",
  },
  {
    src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
    title: "World Travel Adventure",
    category: "travel",
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    title: "Tropical Beach Sunset",
    category: "travel",
  },
  {
    src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    title: "Dubai Skyline",
    category: "travel",
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80",
    title: "Mountain Hiking",
    category: "travel",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    title: "Gourmet Platter",
    category: "food",
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    title: "Fresh Margherita Pizza",
    category: "food",
  },
  {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    title: "Healthy Bowl",
    category: "food",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    title: "Gym Training Session",
    category: "fitness",
  },
  {
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    title: "Outdoor Workout",
    category: "fitness",
  },
  {
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    title: "CrossFit Energy",
    category: "fitness",
  },
  {
    src: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
    title: "Golden Retriever Portrait",
    category: "animals",
  },
  {
    src: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80",
    title: "Curious Tabby Cat",
    category: "animals",
  },
  {
    src: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&q=80",
    title: "Majestic Lion",
    category: "animals",
  },
  {
    src: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=800&q=80",
      title: "cute cat",
      category: "animals",
  },
];

let currentFilter = "all";
let visibleImages = [...galleryImages];
let lightboxIndex = 0;

const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function renderGallery() {
  galleryGrid.innerHTML = "";

  galleryImages.forEach((image, index) => {
    const item = document.createElement("article");
    item.className = "gallery-item";
    item.dataset.index = index;
    item.dataset.category = image.category;

    if (currentFilter !== "all" && image.category !== currentFilter) {
      item.classList.add("hidden");
    }

    item.innerHTML = `
      <img src="${image.src}" alt="${image.title}" loading="lazy" />
      <div class="gallery-overlay">
        <i class="fa-solid fa-expand"></i>
        <h3>${image.title}</h3>
        <span>${image.category}</span>
      </div>
    `;

    item.addEventListener("click", () => openLightbox(index));
    galleryGrid.appendChild(item);
  });

  updateVisibleImages();
}

function updateVisibleImages() {
  visibleImages = galleryImages.filter(
    (img) => currentFilter === "all" || img.category === currentFilter
  );
}

function showSection(sectionId) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.add("active");
  }

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.section === sectionId);
  });

  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = sectionId === "home" ? "hidden" : "auto";
}

function setFilter(filter) {
  currentFilter = filter;

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });

  document.querySelectorAll(".gallery-item").forEach((item) => {
    const match = filter === "all" || item.dataset.category === filter;
    item.classList.toggle("hidden", !match);
  });

  updateVisibleImages();
}

function openLightbox(index) {
  const image = galleryImages[index];
  if (!image) return;

  const visibleIndex = visibleImages.findIndex((img) => img.src === image.src);
  lightboxIndex = visibleIndex >= 0 ? visibleIndex : 0;

  updateLightboxContent();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  const onHome = document.getElementById("home").classList.contains("active");
  document.body.style.overflow = onHome ? "hidden" : "auto";
}

function updateLightboxContent() {
  const image = visibleImages[lightboxIndex];
  if (!image) return;

  lightboxImage.src = image.src.replace("w=800", "w=1400");
  lightboxImage.alt = image.title;
  lightboxTitle.textContent = image.title;
  lightboxCategory.textContent = image.category;
}

function showPrevImage() {
  lightboxIndex = (lightboxIndex - 1 + visibleImages.length) % visibleImages.length;
  updateLightboxContent();
}

function showNextImage() {
  lightboxIndex = (lightboxIndex + 1) % visibleImages.length;
  updateLightboxContent();
}

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showSection(link.dataset.section);
  });
});

document.querySelectorAll("[data-section]").forEach((el) => {
  if (el.classList.contains("nav-link")) return;
  el.addEventListener("click", () => showSection(el.dataset.section));
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", showPrevImage);
document.getElementById("lightboxNext").addEventListener("click", showNextImage);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;

  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showPrevImage();
  if (e.key === "ArrowRight") showNextImage();
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Your message has been received.");
  e.target.reset();
});

let touchStartX = 0;

lightbox.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true }
);

lightbox.addEventListener(
  "touchend",
  (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) < 50) return;
    if (diff > 0) showPrevImage();
    else showNextImage();
  },
  { passive: true }
);

renderGallery();
showSection("home");
