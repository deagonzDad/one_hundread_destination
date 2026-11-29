export class HTMLPointerElement extends HTMLElement {
  constructor() {
    super();
  }
  static get observedAttributes() {
    return ["data-img-src", "data-alt-desc", "data-x", "data-y"];
  }

  connectedCallback() {}
  disconnectedCallback() {}
  attributeChangedCallback(
    name: string,
    _oldValue: string | null,
    _newValue: string | null,
  ) {
    switch (name) {
      case "data-x":
      case "data-y":
        if (this.dataset.x && this.dataset.y) {
          this._updatePoint();
        }
        break;
      case "data-img-src":
        break;
      case "data-alt-desc":
        this._updateImg();
        break;
      default:
        break;
    }
  }
  private _updatePoint() {
    const svgElement = this.querySelector("#pointerSvg") as SVGElement;
    if (svgElement) {
      svgElement.style.setProperty(
        "--circle-center-x",
        this.dataset.x as string,
      );
      svgElement.style.setProperty(
        "--circle-center-y",
        this.dataset.y as string,
      );
    }
  }
  private _updateImg() {
    const imgCtn = this.querySelector("#pointerImg") as HTMLImageElement;
    const svgElement = this.querySelector("#pointerSvg") as SVGElement;
    if (imgCtn && svgElement) {
      const nextSrc = this.dataset.imgSrc as string;
      const nextAlt = this.dataset.altDesc as string;

      if (
        imgCtn.getAttribute("src") === nextSrc &&
        imgCtn.complete &&
        imgCtn.naturalWidth > 0
      ) {
        imgCtn.alt = nextAlt;
        svgElement.setAttribute(
          "viewBox",
          `0 0 ${imgCtn.naturalWidth} ${imgCtn.naturalHeight}`,
        );
        imgCtn.classList.add("is-loaded");
        return;
      }

      imgCtn.onload = () => {
        // Use naturalWidth and naturalHeight to get the original image dimensions
        const originalWidth = imgCtn.naturalWidth;
        const originalHeight = imgCtn.naturalHeight;

        svgElement.setAttribute(
          "viewBox",
          `0 0 ${originalWidth} ${originalHeight}`,
        );

        // Reveal the image smoothly only after it has loaded and synced viewBox
        imgCtn.classList.add("is-loaded");
      };

      imgCtn.onerror = () => {
        // Keep the image hidden if it fails to load
        imgCtn.classList.remove("is-loaded");
        console.error(`Failed to load image: ${imgCtn.src}`);
      };

      imgCtn.classList.remove("is-loaded");
      imgCtn.src = nextSrc;
      imgCtn.alt = nextAlt;
    }
  }
}
customElements.define("pointer-element", HTMLPointerElement);
