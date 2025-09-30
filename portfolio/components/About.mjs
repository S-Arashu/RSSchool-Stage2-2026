import createElement from "../createElements.mjs";
import { body } from "../index.mjs";

function About() {
  const about = createElement("div", "about", body);
  about.setAttribute("id", "about");

  const container = createElement("div", "container", about);
  container.classList.add("container__about");

  const COUNT_OF_BLOCK = 3;

  for (let i = 0; i < COUNT_OF_BLOCK; i += 1) {
    const block = createElement("div", "about__block", container);

    if (i === 0) {
      const imgArea = createElement("img", "about__block-img-1", block);
      imgArea.setAttribute("src", "assets/img/about-1.png");
      imgArea.setAttribute("alt", "Photo");

      const title = createElement("h2", "about__block-title", block);
      title.innerText = "about me";

      const desc = createElement("p", "about__block-desc", block);
      desc.classList.add("block-1");

      desc.innerText =
        "Hi! I’m Vera, a photographer with 5 years of experience. For me, photography is more than just an image. It’s a way to feel the moment, capture the atmosphere, and freeze time. I work with people, stories, and emotions.";
    } else if (i === 1) {
      const desc = createElement("p", "about__block-desc", block);
      desc.classList.add("block-2");

      desc.innerText =
        "I shoot all across Europe. I love natural light, genuine emotions, and beautiful details. Each shot is a small piece of art. My goal is to create timeless images that tell your unique story.";
      const imgArea = createElement("img", "about__block-img-2", block);
      imgArea.setAttribute("src", "assets/img/about-2.png");
      imgArea.setAttribute("alt", "Photo");
    } else if (i === 2) {
      const imgArea = createElement("img", "about__block-img-3", block);
      imgArea.setAttribute("src", "assets/img/about-3.png");
      imgArea.setAttribute("alt", "Photo");

      const desc = createElement("p", "about__block-desc", block);
      desc.classList.add("block-3");
      desc.innerText = "Seeing with heart. Shooting with soul.";
    }
  }
}

export default About;
