const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

/* ================= ROBOT EYES ================= */

const pupils = document.querySelectorAll(".pupil");
const robotHead = document.getElementById("robotHead");

document.addEventListener("mousemove", (e) => {

  const mouseX = e.clientX;
  const mouseY = e.clientY;

  pupils.forEach((pupil) => {

    const eye = pupil.parentElement;

    const rect = eye.getBoundingClientRect();

    const eyeX = rect.left + rect.width / 2;
    const eyeY = rect.top + rect.height / 2;

    const angle = Math.atan2(mouseY - eyeY, mouseX - eyeX);

    const moveX = Math.cos(angle) * 8;
    const moveY = Math.sin(angle) * 8;

    pupil.style.transform =
      `translate(${moveX}px, ${moveY}px)`;

  });

  /* HEAD FOLLOW */

  const headRect = robotHead.getBoundingClientRect();

  const headX = headRect.left + headRect.width / 2;
  const headY = headRect.top + headRect.height / 2;

  const rotateY = (mouseX - headX) / 40;
  const rotateX = -(mouseY - headY) / 50;

  robotHead.style.transform =
    `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;

});