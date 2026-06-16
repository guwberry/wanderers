const giftIntro = document.querySelector("#giftIntro");
const mainWebsite = document.querySelector("#mainWebsite");
const openGiftButton = document.querySelector("#openGift");
const giftBox = document.querySelector("#giftBox");
const sparkleLayer = document.querySelector("#sparkleLayer");
const modal = document.querySelector("#memoryModal");
const modalTitle = document.querySelector("#modalTitle");
const modalDate = document.querySelector("#modalDate");
const modalStory = document.querySelector("#modalStory");
const modalImage = document.querySelector("#modalImage");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const memoryButtons = document.querySelectorAll(".open-memory");
const replayButton = document.querySelector("#replayTour");
let lastFocusedElement = null;

// Edit image paths in index.html. If a photo is missing, a cute placeholder area stays visible.
document.querySelectorAll(".photo-frame img").forEach((image) => {
  image.addEventListener("error", () => {
    image.classList.add("is-missing");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.16
});

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

openGiftButton.addEventListener("click", () => {
  giftBox.classList.add("is-opening");
  makeSparkles(34);

  window.setTimeout(() => {
    giftIntro.classList.add("is-hidden");
    mainWebsite.removeAttribute("aria-hidden");
    document.body.classList.remove("intro-active");
    window.scrollTo({ top: 0, behavior: "auto" });
  }, 950);
});

function makeSparkles(amount) {
  sparkleLayer.innerHTML = "";
  const sparkleMarks = ["&#10022;", "&#9825;", "&#10024;", "&#8902;"];

  for (let index = 0; index < amount; index += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.innerHTML = sparkleMarks[index % sparkleMarks.length];
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${45 + Math.random() * 35}%`;
    sparkle.style.animationDelay = `${Math.random() * 260}ms`;
    sparkle.style.color = index % 3 === 0 ? "#d8c7ff" : "#f18faf";
    sparkleLayer.appendChild(sparkle);
  }
}

function openModal(card) {
  lastFocusedElement = document.activeElement;

  const title = card.dataset.title;
  const date = card.dataset.date;
  const image = card.dataset.image;
  const story = card.dataset.longStory;

  modalTitle.textContent = title;
  modalDate.textContent = date;
  modalStory.textContent = story;
  modalImage.src = image;
  modalImage.alt = `Larger placeholder for ${title}`;
  modalImage.classList.remove("is-missing");

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal__close").focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

memoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.closest(".memory-card"));
  });
});

closeModalButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (!modal.classList.contains("is-open")) {
    return;
  }

  if (event.key === "Escape") {
    closeModal();
  }

  if (event.key === "Tab") {
    trapModalFocus(event);
  }
});

function trapModalFocus(event) {
  const focusableElements = modal.querySelectorAll(
    "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
  );
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
}

replayButton.addEventListener("click", () => {
  closeModal();
  giftBox.classList.remove("is-opening");
  giftIntro.classList.remove("is-hidden");
  mainWebsite.setAttribute("aria-hidden", "true");
  document.body.classList.add("intro-active");
  window.scrollTo({ top: 0, behavior: "auto" });
  openGiftButton.focus();
});
