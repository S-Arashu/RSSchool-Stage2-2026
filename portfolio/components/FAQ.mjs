import createElement from "../createElements.mjs";
import { body } from "../index.mjs";

function FAQ() {
  let checkedItem = localStorage.getItem("checked");

  const QUESTIONS = [
    "How do I book a shoot?",
    "Can I choose the location myself?",
    "How long does the shoot take?",
    "When will I receive the photos?",
    "Will you help me pose?",
    "What should I wear?",
    "Do you retouch the photos?",
    "Can I get the raw files?",
  ];

  const ANSWERS = [
    "Super simple – just message me through any convenient platform (Instagram, Telegram, WhatsApp, or the contact form on this site). We’ll discuss your preferred date, city, and session type. Once confirmed, I’ll reserve the date for you and send over preparation tips.",
    "Absolutely! If there’s a special place you love or have in mind — I’m happy to shoot there. If you’re unsure, I can suggest beautiful spots with great lighting and atmosphere, tailored to your vision and mood.",
    "That depends on the package you choose. On average, sessions last from 1 to 4 hours. We’ll plan the pace and type of shoot together — from relaxed city strolls and love stories to more dynamic or editorial sessions.",
    "You’ll receive your edited photos within 7–14 days. For event and wedding sessions — up to 30 days. I deliver them in a stylish online gallery, where you can download them in full quality or easily share with friends and family.",
    "Definitely! I’ll guide you gently throughout the session — where to look, how to move, how to relax. The goal is to make you feel comfortable and natural. My approach is relaxed, and I’ll never force awkward poses. The result? Real, expressive, and beautiful photos.",
    "After booking, I’ll send you a style guide with suggestions for colors, textures, and combinations. The most important thing is that you feel confident in your outfit. I’m also happy to help you coordinate looks or plan something cohesive for couples or groups.",
    "Yes, all photos are color-corrected and lightly retouched. My editing style is clean and natural — no overdone filters or fake skin. Just you, at your best. Extra retouching is available upon request.",
    "I don’t deliver RAW files. My work includes not only shooting, but also careful selection and editing to create a complete and polished result. You’ll receive only the best images, ready for printing, sharing, or publishing.",
  ];

  const faq = createElement("div", "faq", body);
  faq.setAttribute("id", "faq");

  const container = createElement("div", "container", faq);
  container.classList.add("container__faq");

  const info = createElement("div", "faq__info", container);

  const title = createElement("h2", "faq__title", info);
  title.innerText = "Frequently Asked Questions";

  const description = createElement("p", "faq__description", info);
  description.innerText = "Everything You Wanted to Ask (and a Bit More)";

  const faq__block = createElement("div", "faq__block", container);

  for (let i = 0; i < QUESTIONS.length; i += 1) {
    const questionBlock = createElement("div", "question__block", faq__block);

    const input = createElement("input", "question__input", questionBlock);
    input.setAttribute("id", `question-${i + 1}`);
    input.setAttribute("name", "question");
    input.setAttribute("type", "radio");
    if (i === 0 || i == checkedItem - 1) {
      input.setAttribute("checked", "");
    }

    const label = createElement("label", "question__label", questionBlock);
    label.setAttribute("for", `question-${i + 1}`);
    label.innerText = QUESTIONS[i];

    const answerBlock = createElement("div", "answer__block", questionBlock);

    const answerText = createElement("p", "answer__text", answerBlock);
    answerText.innerText = ANSWERS[i];

    questionBlock.addEventListener("change", (event) => {
      let target = event.target;
      localStorage.setItem("checked", target.id.at(-1));
    });
  }
}

export default FAQ;
