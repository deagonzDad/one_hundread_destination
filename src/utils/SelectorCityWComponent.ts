import styles from "@styles/webComponents/selectorCityWComponent.css?raw";
import { generateDestinationUrl, generateUrl } from "@utils/urlGenerator";
import { getPositiveInteger } from "@utils/DataParsers";
const sheet = new CSSStyleSheet();
sheet.replaceSync(styles);

const ringType = {
  doubleRing: `<div class="outer-ring"><div class="inner-ring"></div></div>`,
  smallRing: `<div class="small-ring"></div>`,
  bigRing: `<div class="small-ring big-ring"></div>`,
};

const patterns = {
  1: ["x", "x", "x", "x", "o", "x", "x", "x", "x"],
  2: ["x", "x", "x", "o", "o", "x", "x", "x", "x"],
  3: ["x", "o", "x", "o", "x", "x", "x", "o", "x"],
  4: ["x", "o", "x", "o", "x", "o", "x", "o", "x"],
};

type ringKeys = keyof typeof ringType;
type baseDataset = string | undefined;
class HTMLPlaceElement extends HTMLElement {
  private countryKey: baseDataset;
  private placeName: baseDataset;
  private placeKey: baseDataset;
  private continentName: baseDataset;
  private weatherType: baseDataset;
  private firstLineMain: baseDataset;
  private firstLineSecondary: baseDataset;
  private secondLine: number | null = null;
  private thirdLine: ringKeys = "doubleRing";
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.shadowRoot!.adoptedStyleSheets = [sheet];

    this.shadowRoot!.innerHTML = `
    <a class="selector-city-link" id="city-link" href="#">
      <div class="flex-item" id="weather-ctn" aria-hidden="true"></div>
      <div class="flex-item item-2">
        <div id="title-ctn">
        </div>
        <div class="charger-ctn" aria-hidden="true">
          <div class="charger-main"></div>
        </div>
      </div>
      <div class="flex-item" id="first-line" aria-hidden="true"></div>
      <div class="flex-item diamond" id="second-line" aria-hidden="true"></div>
      <div class="flex-item" id="third-line" aria-hidden="true"></div>
    </a>
    `;
  }

  connectedCallback() {
    this._extractAndFilterData();
    this._createNewElements();
  }

  disconnectedCallback() {}

  private _extractAndFilterData() {
    this.countryKey = this.dataset.countryKey;
    this.placeName = this.dataset.placeName;
    this.placeKey = this.dataset.placeKey;
    this.continentName = this.dataset.continentName;
    this.weatherType = this.dataset.weather;
    this.firstLineMain = this.dataset.firstLineMain;
    this.firstLineSecondary = this.dataset.firstLineSecondary;
    this.secondLine = getPositiveInteger(this.dataset.secondLine);
    this.thirdLine = (this.dataset.thirdLine as ringKeys) || "doubleRing";
  }

  private _createNewElements() {
    const cityLink = this.shadowRoot!.querySelector(
      "#city-link",
    ) as HTMLAnchorElement;
    const imgDivCtn = this.shadowRoot!.querySelector(
      "#weather-ctn",
    ) as HTMLDivElement;
    const textDivCtn = this.shadowRoot!.querySelector(
      "#title-ctn",
    ) as HTMLDivElement;
    const firstLineDivCtn = this.shadowRoot!.querySelector(
      "#first-line",
    ) as HTMLDivElement;
    const secondLineDivCtn = this.shadowRoot!.querySelector(
      "#second-line",
    ) as HTMLDivElement;
    const thirdLineDivCtn = this.shadowRoot!.querySelector(
      "#third-line",
    ) as HTMLDivElement;

    if (cityLink) {
      const explicitHref = this.dataset.href;
      if (explicitHref) {
        cityLink.href = explicitHref;
      } else if (this.continentName && this.placeKey) {
        cityLink.href = generateDestinationUrl(
          this.continentName,
          this.placeKey,
        );
      } else {
        cityLink.removeAttribute("href");
      }
    }

    if (
      this.weatherType &&
      imgDivCtn &&
      textDivCtn &&
      firstLineDivCtn &&
      secondLineDivCtn &&
      thirdLineDivCtn
    ) {
      const imgCtn = document.createElement("img") as HTMLImageElement;
      imgCtn.src = generateUrl(
        `/images/components/weather_${this.weatherType}.png`,
      );
      imgCtn.alt = "";
      imgCtn.loading = "lazy";
      imgCtn.decoding = "async";
      imgCtn.classList.add("weather-img");
      imgDivCtn.replaceChildren(imgCtn);

      const displayCountry =
        this.placeName || this.countryKey?.replace(/-/g, " ") || "";
      textDivCtn.innerHTML = `<p>${this.placeKey}</p><small>${displayCountry}</small>`;

      firstLineDivCtn.innerHTML = `<div class="sphere" style="--var-main:${this.firstLineMain}; --var-secondary:${this.firstLineSecondary}"></div>`;

      thirdLineDivCtn.innerHTML =
        ringType[this.thirdLine] ?? ringType.doubleRing;

      const patternKey = (
        this.secondLine && this.secondLine in patterns ? this.secondLine : 1
      ) as keyof typeof patterns;
      const dotLayout: string = patterns[patternKey]
        .map((cellType) => {
          if (cellType === "o") {
            return `<div class="dot"></div>`;
          } else {
            return `<div class="dot empty"></div>`;
          }
        })
        .join("");

      secondLineDivCtn.innerHTML = dotLayout;
    }
  }
}

customElements.define("selector-city", HTMLPlaceElement);
