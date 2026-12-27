const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Storage can be blocked, so wrap it safely
const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} }
};

// 1. Light / dark theme, remembered between visits
if (store.get("theme") === "light") root.classList.add("light");
$(".theme-btn").addEventListener("click", () => {
  const light = root.classList.toggle("light");
  store.set("theme", light ? "light" : "dark");
});

// 2. Live styling playground using CSS variables
function restyle() {
  const hue = $("#hue").value;
  const radius = $("#radius").value;
  root.style.setProperty("--hue", hue);
  root.style.setProperty("--radius", `${radius}px`);
  $("#css-out").textContent = `:root { --hue: ${hue}; --radius: ${radius}px; }`;
}
$("#hue").addEventListener("input", restyle);
$("#radius").addEventListener("input", restyle);
restyle();

// 3. Typing effect
const words = ["move.", "respond.", "feel alive.", "fit any screen."];
let word = 0, length = words[0].length, deleting = true;
function type() {
  length += deleting ? -1 : 1;
  $(".typed").textContent = words[word].slice(0, length);
  let wait = deleting ? 50 : 100;
  if (length === 0) { deleting = false; word = (word + 1) % words.length; }
  else if (!deleting && length === words[word].length) { deleting = true; wait = 1800; }
  setTimeout(type, wait);
}
if (!calm) setTimeout(type, 1800);

// 4. Mobile menu
const menu = $(".menu-btn");
const links = $(".links");
function setMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", () => setMenu(false));

// 5. Scroll progress bar and active nav link
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  $(".progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
  let current = "";
  $$("main section").forEach((section) => {
    if (section.getBoundingClientRect().top < innerHeight / 2) current = section.id;
  });
  $$(".links a").forEach((a) => a.classList.toggle("active", a.hash === `#${current}`));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 6. Reveal content as it enters the screen
if ("IntersectionObserver" in window) {
  root.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  $$(".project, .skills, .about > div").forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

// 7. 3D tilt on project screenshots
if (!calm) $$(".shot").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  card.addEventListener("pointerleave", () => (card.style.transform = ""));
});

// 8. Spotlight that follows the mouse on skill cards
$$(".skills li").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - box.left}px`);
    card.style.setProperty("--y", `${e.clientY - box.top}px`);
  });
});

// 9. Copy email to clipboard
$("#copy").addEventListener("click", async (e) => {
  const button = e.currentTarget;
  try {
    await navigator.clipboard.writeText("sangrammore322@gmail.com");
    button.textContent = "Email copied";
  } catch {
    button.textContent = "Copy failed, please select the address";
  }
  setTimeout(() => (button.textContent = "Copy email"), 2500);
});

// 10. Open and close the style panel in the corner
$(".style-btn").addEventListener("click", (e) => {
  const panel = $(".controls");
  panel.hidden = !panel.hidden;
  e.currentTarget.setAttribute("aria-expanded", !panel.hidden);
});

// 11. Repeat the skills strip so it loops without a gap
const strip = $(".marquee div");
strip.innerHTML += strip.innerHTML;

// 12. Ring that follows the mouse
if (!calm) addEventListener("pointermove", (e) => {
  const ring = $(".cursor");
  ring.style.opacity = 1;
  ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});