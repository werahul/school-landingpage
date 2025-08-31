// ===== DOM ELEMENTS =====
const enquiryToggle = document.getElementById("enquiry-toggle");
const enquiryPopup = document.getElementById("enquiry-popup");
const enquiryClose = document.getElementById("enquiry-close");
const enquiryForm = document.querySelector(".enquiry-form");

const navbar = document.getElementById("navbar");

// Hero carousel elements
const carouselTrack = document.getElementById("carousel-track");
const carouselPrevBtn = document.getElementById("prevBtn");
const carouselNextBtn = document.getElementById("nextBtn");

// Exhibition slider elements
const exhibitionSlider = document.getElementById("slider");
const exhibitionPrevBtn = document.getElementById("exhibition-prevBtn");
const exhibitionNextBtn = document.getElementById("exhibition-nextBtn");

// ===== ENQUIRY POPUP FUNCTIONALITY =====
function openEnquiryPopup() {
  enquiryPopup.classList.remove("enquiry-popup--hidden");
  document.body.style.overflow = "hidden"; // Prevent background scrolling
}

function closeEnquiryPopup() {
  enquiryPopup.classList.add("enquiry-popup--hidden");
  document.body.style.overflow = ""; // Restore scrolling
}

// Event listeners for enquiry popup
enquiryToggle.addEventListener("click", openEnquiryPopup);
enquiryClose.addEventListener("click", closeEnquiryPopup);

// Close popup when clicking outside
enquiryPopup.addEventListener("click", (e) => {
  if (e.target === enquiryPopup) {
    closeEnquiryPopup();
  }
});

// Close popup with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !enquiryPopup.classList.contains("enquiry-popup--hidden")) {
    closeEnquiryPopup();
  }
});

// ===== ENQUIRY FORM VALIDATION =====
function validateForm(formData) {
  const errors = [];
  
  if (!formData.get("parent-name").trim()) {
    errors.push("Parent's name is required");
  }
  
  const phone = formData.get("phone-number").trim();
  if (!phone) {
    errors.push("Phone number is required");
  } else if (!/^[\+]?[0-9\s\-\(\)]{10,}$/.test(phone)) {
    errors.push("Please enter a valid phone number");
  }
  
  if (!formData.get("grade").trim()) {
    errors.push("Grade information is required");
  }
  
  return errors;
}

function showFormErrors(errors) {
  // Clear previous errors
  const existingErrors = enquiryPopup.querySelectorAll(".enquiry-form__error");
  existingErrors.forEach(error => error.remove());
  
  // Show new errors
  errors.forEach(errorMessage => {
    const errorElement = document.createElement("div");
    errorElement.className = "enquiry-form__error";
    errorElement.textContent = errorMessage;
    errorElement.style.color = "#ef4444";
    errorElement.style.fontSize = "0.875rem";
    errorElement.style.marginTop = "0.5rem";
    errorElement.style.textAlign = "center";
    
    enquiryForm.appendChild(errorElement);
  });
}

function clearFormErrors() {
  const errors = enquiryPopup.querySelectorAll(".enquiry-form__error");
  errors.forEach(error => error.remove());
}

// Handle form submission
enquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  clearFormErrors();
  
  const formData = new FormData(enquiryForm);
  const errors = validateForm(formData);
  
  if (errors.length > 0) {
    showFormErrors(errors);
    return;
  }
  
  // Simulate form submission
  const submitButton = enquiryForm.querySelector(".enquiry-form__button");
  const originalText = submitButton.textContent;
  
  submitButton.textContent = "Submitting...";
  submitButton.disabled = true;
  
  // Simulate API call
  setTimeout(() => {
    submitButton.textContent = "Submitted Successfully!";
    submitButton.style.background = "linear-gradient(135deg, #10b981, #059669)";
    
    // Reset form after showing success
    setTimeout(() => {
      enquiryForm.reset();
      submitButton.textContent = originalText;
      submitButton.style.background = "linear-gradient(135deg, #facc15, #fbbf24)";
      submitButton.disabled = false;
      closeEnquiryPopup();
    }, 2000);
  }, 1500);
});

// ===== NAVBAR SCROLL EFFECT =====
function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add("navbar--scrolled");
  } else {
    navbar.classList.remove("navbar--scrolled");
  }
}

window.addEventListener("scroll", handleNavbarScroll);

// ===== HERO CAROUSEL FUNCTIONALITY =====
class HeroCarousel {
  constructor(track, prevBtn, nextBtn) {
    this.track = track;
    this.prevBtn = prevBtn;
    this.nextBtn = nextBtn;
    this.slides = track.children;
    this.verticalIndex = 0;
    this.horizontalIndex = 0;
    this.isPaused = false;
    this.interval = null;
    
    this.init();
  }
  
  init() {
    this.bindEvents();
    this.startAutoplay();
    this.showSlide();
  }
  
  bindEvents() {
    this.prevBtn.addEventListener("click", () => this.prevSlide());
    this.nextBtn.addEventListener("click", () => this.nextSlide());
    
    // Pause on hover
    this.track.addEventListener("mouseenter", () => this.pause());
    this.track.addEventListener("mouseleave", () => this.resume());
    
    // Touch/swipe support
    this.track.addEventListener("touchstart", (e) => this.handleTouchStart(e));
    this.track.addEventListener("touchend", (e) => this.handleTouchEnd(e));
  }
  
  showSlide() {
    if (!this.slides.length) return;
    
    const slideWidth = this.slides[0].children[0].offsetWidth + 16;
    const slideHeight = this.slides[0].offsetHeight;
    const x = -this.horizontalIndex * slideWidth;
    const y = -this.verticalIndex * slideHeight;
    
    this.track.style.transform = `translate(${x}px, ${y}px)`;
  }
  
  nextSlide() {
    if (this.isPaused) return;
    
    this.horizontalIndex++;
    if (this.horizontalIndex >= this.slides[this.verticalIndex].children.length) {
      this.horizontalIndex = 0;
      this.verticalIndex = (this.verticalIndex + 1) % this.slides.length;
    }
    this.showSlide();
  }
  
  prevSlide() {
    this.horizontalIndex--;
    if (this.horizontalIndex < 0) {
      this.verticalIndex = (this.verticalIndex - 1 + this.slides.length) % this.slides.length;
      this.horizontalIndex = this.slides[this.verticalIndex].children.length - 1;
    }
    this.showSlide();
  }
  
  handleTouchStart(e) {
    this.touchStartX = e.touches[0].clientX;
    this.touchStartY = e.touches[0].clientY;
  }
  
  handleTouchEnd(e) {
    if (!this.touchStartX || !this.touchStartY) return;
    
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const deltaX = endX - this.touchStartX;
    const deltaY = endY - this.touchStartY;
    const threshold = 50;
    
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      // Horizontal swipe
      if (deltaX > threshold) {
        this.prevSlide();
      } else if (deltaX < -threshold) {
        this.nextSlide();
      }
    } else {
      // Vertical swipe
      if (deltaY > threshold) {
        this.verticalIndex = (this.verticalIndex - 1 + this.slides.length) % this.slides.length;
        this.horizontalIndex = 0;
        this.showSlide();
      } else if (deltaY < -threshold) {
        this.verticalIndex = (this.verticalIndex + 1) % this.slides.length;
        this.horizontalIndex = 0;
        this.showSlide();
      }
    }
    
    this.touchStartX = null;
    this.touchStartY = null;
  }
  
  startAutoplay() {
    this.interval = setInterval(() => this.nextSlide(), 3000);
  }
  
  pause() {
    this.isPaused = true;
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
  
  resume() {
    this.isPaused = false;
    if (!this.interval) {
      this.startAutoplay();
    }
  }
  
  destroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}

// ===== EXHIBITION SLIDER FUNCTIONALITY =====
class ExhibitionSlider {
  constructor(slider, prevBtn, nextBtn) {
    this.slider = slider;
    this.prevBtn = prevBtn;
    this.nextBtn = nextBtn;
    this.cardWidth = 0;
    this.interval = null;
    
    this.init();
  }
  
  init() {
    this.calculateCardWidth();
    this.bindEvents();
    this.startAutoplay();
    
    // Recalculate on resize
    window.addEventListener("resize", () => this.calculateCardWidth());
  }
  
  calculateCardWidth() {
    const firstCard = this.slider.querySelector("article");
    if (firstCard) {
      this.cardWidth = firstCard.offsetWidth + 24; // 24px gap
    }
  }
  
  bindEvents() {
    this.prevBtn.addEventListener("click", () => this.prevSlide());
    this.nextBtn.addEventListener("click", () => this.nextSlide());
    
    // Pause autoplay on hover
    this.slider.addEventListener("mouseenter", () => this.pause());
    this.slider.addEventListener("mouseleave", () => this.resume());
  }
  
  prevSlide() {
    this.slider.scrollBy({ left: -this.cardWidth, behavior: "smooth" });
  }
  
  nextSlide() {
    this.slider.scrollBy({ left: this.cardWidth, behavior: "smooth" });
    
    // Reset to beginning if at end
    if (this.slider.scrollLeft + this.slider.clientWidth >= this.slider.scrollWidth) {
      setTimeout(() => {
        this.slider.scrollTo({ left: 0, behavior: "smooth" });
      }, 500);
    }
  }
  
  startAutoplay() {
    this.interval = setInterval(() => this.nextSlide(), 8000);
  }
  
  pause() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
  
  resume() {
    if (!this.interval) {
      this.startAutoplay();
    }
  }
  
  destroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}

// ===== PERFORMANCE OPTIMIZATION =====
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Optimize scroll handler
const debouncedScrollHandler = debounce(handleNavbarScroll, 10);
window.addEventListener("scroll", debouncedScrollHandler);

// ===== ACCESSIBILITY IMPROVEMENTS =====
function enhanceAccessibility() {
  // Add keyboard navigation for carousel
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      if (carouselPrevBtn) carouselPrevBtn.click();
      if (exhibitionPrevBtn) exhibitionPrevBtn.click();
    } else if (e.key === "ArrowRight") {
      if (carouselNextBtn) carouselNextBtn.click();
      if (exhibitionNextBtn) exhibitionNextBtn.click();
    }
  });
  
  // Add focus management for popup
  enquiryToggle.addEventListener("click", () => {
    setTimeout(() => {
      const firstInput = enquiryPopup.querySelector("input");
      if (firstInput) firstInput.focus();
    }, 100);
  });
}

// ===== INITIALIZATION =====
function init() {
  // Initialize carousels only if elements exist
  if (carouselTrack && carouselPrevBtn && carouselNextBtn) {
    window.heroCarousel = new HeroCarousel(carouselTrack, carouselPrevBtn, carouselNextBtn);
  }
  
  if (exhibitionSlider && exhibitionPrevBtn && exhibitionNextBtn) {
    window.exhibitionSlider = new ExhibitionSlider(exhibitionSlider, exhibitionPrevBtn, exhibitionNextBtn);
  }
  
  enhanceAccessibility();
  
  // Add loading state management
  window.addEventListener("load", () => {
    document.body.classList.add("loaded");
  });
}

// ===== ERROR HANDLING =====
window.addEventListener("error", (e) => {
  console.error("JavaScript error:", e.error);
});

// ===== CLEANUP ON PAGE UNLOAD =====
window.addEventListener("beforeunload", () => {
  if (window.heroCarousel) {
    window.heroCarousel.destroy();
  }
  if (window.exhibitionSlider) {
    window.exhibitionSlider.destroy();
  }
});

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}