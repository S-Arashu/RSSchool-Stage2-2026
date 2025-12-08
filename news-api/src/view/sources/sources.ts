import './sources.css';
import type { Article } from '../appView';

class Sources {
  public draw(data: Article[]): void {
    const fragment: DocumentFragment = document.createDocumentFragment();
    const sourceItemTemp: HTMLTemplateElement | null =
      document.querySelector<HTMLTemplateElement>('#sourceItemTemp');

    if (!sourceItemTemp) return;

    data.forEach((item: Article): void => {
      const sourceClone: DocumentFragment = sourceItemTemp.content.cloneNode(
        true
      ) as DocumentFragment;

      const itemName: HTMLElement | null =
        sourceClone.querySelector<HTMLElement>('.source__item-name');
      if (itemName) {
        itemName.textContent = item.name;
      }

      const itemElement: HTMLElement | null =
        sourceClone.querySelector<HTMLElement>('.source__item');
      if (itemElement) {
        itemElement.setAttribute('data-source-id', item.id);
      }

      fragment.append(sourceClone);
    });

    const sourcesElement: HTMLElement | null =
      document.querySelector<HTMLElement>('.sources');
    if (sourcesElement) {
      sourcesElement.append(fragment);
    }
  }
}

export default Sources;
