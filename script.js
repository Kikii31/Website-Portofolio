document.getElementById("hbg").onclick = () =>
  document.getElementById("mob").classList.toggle("open");

function cm() {
  document.getElementById("mob").classList.remove("open");
}

const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("v"), i * 80);
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".r").forEach((el) => obs.observe(el));

const skObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        document
          .querySelectorAll(".s-fill")
          .forEach((b) => (b.style.width = b.dataset.w + "%"));
        skObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.3 },
);
const sk = document.getElementById("skill");
if (sk) skObs.observe(sk);

const secs = document.querySelectorAll("section[id]");
const nls = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let cur = "";
  secs.forEach((s) => {
    if (scrollY >= s.offsetTop - 100) cur = s.id;
  });
  nls.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + cur),
  );
});

function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector("button");
  const original = btn.textContent;
  btn.textContent = "Terkirim ✓";
  btn.style.background = "rgba(255,255,255,0.25)";
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = "";
    e.target.reset();
  }, 3000);
}

// Drag to scroll untuk project
const slider = document.querySelector(".project-scroll-wrap");
let isDown = false;
let startX;
let scrollLeft;

if (slider) {
  slider.addEventListener("mousedown", (e) => {
    isDown = true;
    slider.classList.add("active");
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });

  slider.addEventListener("mouseleave", () => {
    isDown = false;
    slider.classList.remove("active");
  });

  slider.addEventListener("mouseup", () => {
    isDown = false;
    slider.classList.remove("active");
  });

  slider.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;
    slider.scrollLeft = scrollLeft - walk;
  });
}
// Navigasi tombol project
const pSlider = document.getElementById("projectSlider");
const pPrev = document.getElementById("p-prev");
const pNext = document.getElementById("p-next");

if (pSlider && pPrev && pNext) {
  const cardWidth = 380 + 32; // width card + gap
  const scrollAmount = cardWidth * 2; // geser 2 card per klik

  pPrev.addEventListener("click", () => {
    pSlider.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });

  pNext.addEventListener("click", () => {
    pSlider.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });

  // Update tombol disabled saat scroll
  function updateNav() {
    pPrev.disabled = pSlider.scrollLeft <= 0;
    pNext.disabled =
      pSlider.scrollLeft >= pSlider.scrollWidth - pSlider.clientWidth - 1;
  }

  pSlider.addEventListener("scroll", updateNav);
  updateNav();
}
