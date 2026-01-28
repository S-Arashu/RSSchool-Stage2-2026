export function createCarSvg(color: string): SVGElement {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '60');
  svg.setAttribute('height', '40');
  svg.setAttribute('viewBox', '0 0 60 40');
  svg.classList.add('car-svg');

  svg.innerHTML = `
    <g fill="${color}">
      <path d="M10,25 L15,15 L25,10 L40,10 L50,15 L55,25 Z" />
      <rect x="5" y="25" width="50" height="8" rx="2" />
      <path d="M20,12 L25,12 L28,18 L22,18 Z" fill="rgba(255,255,255,0.3)" />
      <path d="M32,12 L42,12 L45,18 L35,18 Z" fill="rgba(255,255,255,0.3)" />
      <circle cx="15" cy="33" r="5" fill="#333" />
      <circle cx="15" cy="33" r="3" fill="#666" />
      <circle cx="45" cy="33" r="5" fill="#333" />
      <circle cx="45" cy="33" r="3" fill="#666" />
      <circle cx="54" cy="20" r="2" fill="#FFD700" />
      <circle cx="54" cy="26" r="2" fill="#FF4500" />
    </g>
  `;

  return svg;
}

export function updateCarSvgColor(svg: SVGElement, color: string): void {
  const paths = svg.querySelectorAll('g > path:not([fill*="rgba"]), g > rect');
  for (const path of paths) {
    path.setAttribute('fill', color);
  }
}
