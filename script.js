// script.js

const text = `Your body is the only place you have to live—treat it with the care it deserves. Whether it's lifting weights, flowing through yoga, or finding stillness in meditation, every step you take is a powerful move toward a better you. Fitness isn’t just about looking good; it’s about feeling strong, confident, and full of energy. Push past your limits, fuel your passion, and commit to a lifestyle that celebrates your well-being. Remember, you don’t have to be extreme—just consistent. Start today. Because the best project you’ll ever work on is YOU.`;

let index = 0;
const typingSpeed = 40;

window.onload = function () {
  const target = document.getElementById("typing-text");
  target.innerHTML = "";

  function typeParagraph() {
    if (index < text.length) {
      target.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeParagraph, typingSpeed);
    }
  }

  typeParagraph();
};