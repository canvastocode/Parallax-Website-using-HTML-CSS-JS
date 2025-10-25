

const hero = document.getElementById("hero");
const headphones = document.getElementById("headphones");

hero.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 40;
  const y = (window.innerHeight / 2 - e.pageY) / 40;
  headphones.style.transform = `translate(-50%, -50%) rotateY(${x}deg) rotateX(${y}deg)`;
});

hero.addEventListener("mouseleave", () => {
  headphones.style.transform =
    "translate(-50%, -50%) rotateY(0deg) rotateX(0deg)";
});





