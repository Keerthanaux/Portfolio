// Smaller Glow Follow
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
document
  .getElementById("viewProjects")
  .addEventListener("click", () => {
    document
      .getElementById("projects")
      .scrollIntoView({ behavior: "smooth" });
  });

const aboutSection = document.querySelector(".about-container");

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight * 0.85;
  const top = aboutSection.getBoundingClientRect().top;

  if (top < trigger) {
    aboutSection.style.opacity = "1";
    aboutSection.style.transform = "translateY(0)";
  }
});

// Initial state
aboutSection.style.opacity = "0";
aboutSection.style.transform = "translateY(60px)";
aboutSection.style.transition = "0.8s ease";

const dots = document.querySelectorAll(".cursor-trail span");

let mouse = { x: 0, y: 0 };
let positions = [];

for (let i = 0; i < dots.length; i++) {
  positions.push({ x: 0, y: 0 });
}

document.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

function animate() {
  let x = mouse.x;
  let y = mouse.y;

  dots.forEach((dot, index) => {
    positions[index].x += (x - positions[index].x) * 0.35;
    positions[index].y += (y - positions[index].y) * 0.35;

    dot.style.left = positions[index].x + "px";
    dot.style.top = positions[index].y + "px";

    x = positions[index].x;
    y = positions[index].y;
  });

  requestAnimationFrame(animate);
}

animate();
