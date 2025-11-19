export function createElement(tag, classes = [], content = "") {
  const element = document.createElement(tag);

  if (classes.length > 0) {
    element.classList.add(...classes);
  }

  if (content) {
    element.innerHTML = content;
  }

  return element;
}
