export const createElement = (
  tagName: keyof HTMLElementTagNameMap,
  options: {
    className?: string;
    textContent?: string;
    attributes?: Record<string, string>;
    dataset?: Record<string, string>;
  } = {}
): HTMLElement => {
  const element = document.createElement(tagName);

  if (options.className) element.className = options.className;
  if (options.textContent) element.textContent = options.textContent;

  if (options.attributes) {
    Object.entries(options.attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
  }

  if (options.dataset) {
    Object.entries(options.dataset).forEach(([key, value]) => {
      element.dataset[key] = value;
    });
  }

  return element;
};
