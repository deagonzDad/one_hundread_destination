import {
  QUERYSTRING_CONTINENT,
  QUERYSTRING_COUNTRY_NAME,
  QUERYSTRING_PLACE_TO_VISIT,
} from "@constants/worldMapConstants";
import {
  generateUrl,
  GetJson,
  slugifyCity,
} from "./urlGenerator";
import {
  generateRandomNumber,
  randomColorGen,
  randomIndexGen,
  validCircles,
} from "./RandomFiller";
import { SetDataAttributes } from "./DataParsers";
import "@utils/SelectorCityWComponent";
import type { Places } from "src/types/continents";
import type { HTMLPointerElement } from "./PointerWComponent";

const Selectors = {
  SCROLLER: "#placesScroll",
  CONTINENT_IMG: "#continentImg",
  SELECTOR_CITY: "#selectorCityCtn",
  SCROLLER_INNER: ".scroller__inner",
  TOGGLE_BTN: "#placesToggleBtn",
  CITY_HEADING: "#cityHeading",
  PLACE_IMG: "#placeImg",
} as const;

class HTMLPlaceElement extends HTMLElement {
  constructor() {
    super();
  }

  public country: string | null = null;
  public place: string | null = null;
  public continent: string | null = null;

  private _scroller: HTMLElement | null = null;
  private _toggleBtn: HTMLButtonElement | null = null;
  private _placeImg: HTMLImageElement | null = null;
  private _isUserPaused = false;
  private _isHoverPaused = false;
  private _isFocusPaused = false;
  private _handlePlaceImgError: () => void = () => {
    if (!this._placeImg) {
      return;
    }
    this._placeImg.removeEventListener("error", this._handlePlaceImgError);
    this._applyFallbackImage(this._placeImg);
  };
  private _handleMouseEnter: () => void = () => {
    this._isHoverPaused = true;
    this._syncPauseState();
  };
  private _handleMouseLeave: () => void = () => {
    this._isHoverPaused = false;
    this._syncPauseState();
  };
  private _handleFocusIn: () => void = () => {
    this._isFocusPaused = true;
    this._syncPauseState();
  };
  private _handleFocusOut: (event: FocusEvent) => void = (event) => {
    const nextFocused = event.relatedTarget as Node | null;
    if (!nextFocused || !this._scroller?.contains(nextFocused)) {
      this._isFocusPaused = false;
      this._syncPauseState();
    }
  };
  private _handleToggleClick: () => void = () => {
    this._isUserPaused = !this._isUserPaused;
    this._syncToggleButton();
    this._syncPauseState();
  };

  connectedCallback() {
    const continentImgCtn = this.querySelector(
      Selectors.CONTINENT_IMG,
    ) as HTMLPointerElement;
    this._resolveDestinationParams();
    this._setTitle();
    this._setupPlaceImage();
    this._setImagePoint(continentImgCtn);
    this._setSelectorCity();
    this._fillDataPlaces(continentImgCtn);
    this._injectStyles();
    this._injectAnimationStyles();
    this._setupPauseControls();
  }

  disconnectedCallback() {
    this._scroller?.removeEventListener("mouseenter", this._handleMouseEnter);
    this._scroller?.removeEventListener("mouseleave", this._handleMouseLeave);
    this._scroller?.removeEventListener("focusin", this._handleFocusIn);
    this._scroller?.removeEventListener("focusout", this._handleFocusOut);
    this._toggleBtn?.removeEventListener("click", this._handleToggleClick);
    this._placeImg?.removeEventListener("error", this._handlePlaceImgError);
  }

  private _setTitle() {
    if (!this.dataset.place && this.place) {
      document.title += ` - ${this.place}`;
      const cityHeading = this.querySelector(Selectors.CITY_HEADING);
      if (cityHeading && !cityHeading.textContent?.trim()) {
        cityHeading.textContent = this.place;
      }
    }
  }

  private _resolveDestinationParams() {
    if (this.dataset.place || this.dataset.continent || this.dataset.country) {
      this.place = this.dataset.place ?? null;
      this.country = this.dataset.country ?? null;
      const rawContinent = this.dataset.continent ?? null;
      this.continent = rawContinent === "Australia" ? "Oceania" : rawContinent;
      return;
    }

    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    this.place = urlParams.get(QUERYSTRING_PLACE_TO_VISIT);
    this.country = urlParams.get(QUERYSTRING_COUNTRY_NAME);
    const rawContinent = urlParams.get(QUERYSTRING_CONTINENT);
    this.continent = rawContinent === "Australia" ? "Oceania" : rawContinent;
  }
  private _setImageAttributes(
    element: HTMLPointerElement,
    attributes: Record<string, string>,
  ) {
    SetDataAttributes(element, attributes);
  }
  private _setImagePoint(continentCtn: HTMLPointerElement) {
    if (continentCtn) {
      const imgUrl = `images/continents/${this.continent}.webp`;

      const attributes = {
        imgSrc: generateUrl(imgUrl),
        altDesc: `A stylized image of the continent of ${this.continent}`,
      };
      this._setImageAttributes(continentCtn, attributes);
    }
  }

  private _setSelectorCity() {
    const selectorCtn = this.querySelector(Selectors.SELECTOR_CITY);
    if (selectorCtn) {
      const mainColor = randomColorGen();
      const secondaryColor = randomColorGen();
      const randomNumberTemp = generateRandomNumber();
      const selectorCity = document.createElement("selector-city");
      const continentForUrl = this.dataset.continentKey ?? this.continent ?? "";
      SetDataAttributes(selectorCity, {
        placeKey: this.place ?? "",
        countryKey: this.country?.toLowerCase().replace(/\s/g, "-") ?? "",
        continentName: this.continent ?? "",
        placeName: this.country ?? "",
        href: continentForUrl
          ? generateUrl(`/continents/${continentForUrl}/`)
          : "",
        weather: "test",
        firstLineMain: mainColor,
        firstLineSecondary: secondaryColor,
        secondLine: `${randomNumberTemp}`,
        thirdLine: `${validCircles[randomIndexGen()]}`,
      });
      selectorCtn.replaceChildren(selectorCity);
    }
  }

  private async _fillDataPlaces(element: HTMLPointerElement) {
    const scrollCtn = this.querySelector(
      Selectors.SCROLLER,
    ) as HTMLDivElement | null;
    const hasPrerenderedPlaces = Boolean(
      scrollCtn?.querySelector(Selectors.SCROLLER_INNER),
    );
    const precomputedX = this.dataset.x;
    const precomputedY = this.dataset.y;

    if (hasPrerenderedPlaces && precomputedX && precomputedY) {
      if (element) {
        this._setImageAttributes(element, {
          x: precomputedX,
          y: precomputedY,
        });
      }
      this._setupInfiniteScroll();
      return;
    }

    try {
      const file = (await GetJson(`json/${this.continent}.json`)) as Places;
      if (file && scrollCtn) {
        const place = file[this.place ?? ""];

        if (!hasPrerenderedPlaces && place?.placesToVisit) {
          const htmlData = place.placesToVisit
            .map(({ placeName, description }, idx) =>
              this._createDetails(placeName, description, idx + 1),
            )
            .join("");
          const totalItems = place.placesToVisit.length;
          const baseCardWidth = 220;
          scrollCtn.innerHTML = `<div class="scroller__inner" style="--width-card:${baseCardWidth}px;--quantity:${totalItems};">${htmlData}</div>`;
        }
        if (!this.dataset.place) {
          this._updatePlaceImage(place?.image);
        }
        this._setupInfiniteScroll();

        if (element && place?.coords) {
          const attributesCoord = {
            x: place.coords.x,
            y: place.coords.y,
          };
          this._setImageAttributes(element, attributesCoord);
        }
      }
    } catch (error) {
      console.error("Failed to fill data places:", error);
    }
  }

  private _setupPlaceImage() {
    this._placeImg = this.querySelector(
      Selectors.PLACE_IMG,
    ) as HTMLImageElement | null;
    if (this._placeImg && this.dataset.place) {
      this._attachImageErrorHandler(this._placeImg);
    }
  }

  private _updatePlaceImage(customImage?: string) {
    const img =
      this._placeImg ??
      (this.querySelector(Selectors.PLACE_IMG) as HTMLImageElement | null);
    if (!img || !this.place) {
      return;
    }
    this._placeImg = img;
    const isCustom = Boolean(customImage);
    const targetSrc =
      customImage || generateUrl(`/images/places/${slugifyCity(this.place)}.webp`);

    img.classList.remove("is-fallback");
    img.alt = this.country ? `${this.place}, ${this.country}` : this.place;
    img.dataset.aiGenerated = isCustom ? "false" : "true";

    this._attachImageErrorHandler(img);
    img.src = targetSrc;
  }

  private _attachImageErrorHandler(img: HTMLImageElement) {
    img.removeEventListener("error", this._handlePlaceImgError);
    img.addEventListener("error", this._handlePlaceImgError, { once: true });

    if (img.complete && img.naturalWidth === 0) {
      img.removeEventListener("error", this._handlePlaceImgError);
      this._applyFallbackImage(img);
    }
  }

  private _applyFallbackImage(img: HTMLImageElement) {
    const fallbackSrc = generateUrl("/images/places/image.webp");
    if (img.getAttribute("src") !== fallbackSrc) {
      img.src = fallbackSrc;
    }
    img.classList.add("is-fallback");
    img.dataset.aiGenerated = "false";
  }

  private _setupInfiniteScroll() {
    const scroller = this.querySelector(Selectors.SCROLLER);
    if (scroller) {
      // Future infinite scroll setup can go here
    }
  }

  private _setupPauseControls() {
    this._scroller?.removeEventListener("mouseenter", this._handleMouseEnter);
    this._scroller?.removeEventListener("mouseleave", this._handleMouseLeave);
    this._scroller?.removeEventListener("focusin", this._handleFocusIn);
    this._scroller?.removeEventListener("focusout", this._handleFocusOut);
    this._toggleBtn?.removeEventListener("click", this._handleToggleClick);

    this._scroller = this.querySelector(Selectors.SCROLLER);
    this._toggleBtn = this.querySelector(
      Selectors.TOGGLE_BTN,
    ) as HTMLButtonElement | null;

    this._isUserPaused =
      this._toggleBtn?.getAttribute("aria-pressed") === "true";
    this._isHoverPaused = false;
    this._isFocusPaused = false;
    this._syncToggleButton();
    this._syncPauseState();

    if (this._scroller) {
      this._scroller.addEventListener("mouseenter", this._handleMouseEnter);
      this._scroller.addEventListener("mouseleave", this._handleMouseLeave);
      this._scroller.addEventListener("focusin", this._handleFocusIn);
      this._scroller.addEventListener("focusout", this._handleFocusOut);
    }
    if (this._toggleBtn) {
      this._toggleBtn.addEventListener("click", this._handleToggleClick);
    }
  }

  private _syncPauseState() {
    if (!this._scroller) {
      return;
    }
    if (this._isUserPaused || this._isHoverPaused || this._isFocusPaused) {
      this._scroller.setAttribute("data-paused", "true");
    } else {
      this._scroller.removeAttribute("data-paused");
    }
  }

  private _syncToggleButton() {
    if (!this._toggleBtn) {
      return;
    }
    this._toggleBtn.setAttribute("aria-pressed", String(this._isUserPaused));
    this._toggleBtn.textContent = this._isUserPaused ? "Play" : "Pause";
  }

  private _createDetails = (
    title: string,
    content: string,
    idx: number,
  ) => `<details class="accordion-item" style="--position: ${idx}" open>
            <summary class="accordion-header"><h3 class="place-card-title">${title}</h3></summary>
            <div class="accordion-content">
              <p>${content}</p>
            </div>
          </details>`;

  private _injectStyles() {
    if (this.querySelector('style[data-place-styles="accordion"]')) {
      return;
    }
    const style = document.createElement("style");
    style.setAttribute("data-place-styles", "accordion");
    style.textContent = `
      .accordion-container {
        display: flex;
        gap: 20px; 
        flex-wrap: wrap;
        align-items:stretch;
      }

      .accordion-item {
        background-color: #732d91;
        color: #ffffff;
        border-radius: 8px;
        box-sizing: border-box;
        padding: 1.4rem 1.6rem;
        width: var(--width-card);
        height: 85%;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.14);
        transition: background-color 0.3s ease;
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
      }

      .accordion-item:focus-within {
        outline: 2px solid #ffffff;
        outline-offset: 2px;
      }

      .accordion-item > summary {
        min-height: 44px;
        box-sizing: border-box;
        font-size: 1.8rem;
        line-height: 1.25;
        letter-spacing: 0.04em;
        cursor: pointer;
        overflow: visible;
        white-space: nowrap;
        text-overflow: ellipsis;
      }

      .accordion-item > summary:focus-visible {
        outline: 2px solid #ffffff;
        outline-offset: 2px;
        border-radius: 4px;
      }

      .place-card-title {
        display: inline;
        font-size: inherit;
        font-weight: 400;
        line-height: inherit;
        margin: 0;
      }

      .accordion-item[open] > summary {
        overflow: visible;
        white-space: initial;
        text-overflow: ellipsis;
      }

      .accordion-item[open] {
        background-color: #732d91;
      }

      .accordion-content {
        flex-grow: 1;
        overflow-y: auto;
        padding-right: 0.4rem;
        scrollbar-color: rgba(255, 255, 255, 0.5) transparent;
        scrollbar-width: thin;
      }

      .accordion-content p {
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
        font-size: 1.4rem;
        line-height: 1.5;
        margin: 0;
      }
      
    `;
    this.appendChild(style);
  }

  private _injectAnimationStyles() {
    if (this.querySelector('style[data-place-styles="animation"]')) {
      return;
    }
    const style = document.createElement("style");
    style.setAttribute("data-place-styles", "animation");
    style.textContent = `
      .scroller__inner {
        display: flex;
        width: 100%;
        height: 100%;
        min-width: calc(var(--width-card) * var(--quantity));
        position: relative;
      }
      .scroller__inner .accordion-item {
        --base-time: 22s;
        width: var(--width-card);
        position: absolute;
        animation: autoRun var(--base-time) linear infinite;
        animation-delay: calc(
          (var(--base-time) / var(--quantity)) * (var(--position) - 1) * -1
        );
      }

      @keyframes autoRun {
        from {
          left: 100%;
        }
        to {
          left: calc(var(--width-card) * -1);
        }
      }

      #placesScroll[data-paused="true"] {
        overflow-x: auto;
        overflow-y: hidden;
        mask-image: none;
        -webkit-mask-image: none;
        scroll-snap-type: x proximity;
        scrollbar-color: #732d91 transparent;
        scrollbar-width: thin;
      }

      #placesScroll[data-paused="true"] .scroller__inner {
        position: static;
        gap: 1.2rem;
        min-width: max-content;
        padding-bottom: 0.6rem;
      }

      #placesScroll[data-paused="true"] .accordion-item {
        position: static;
        animation: none;
        flex: 0 0 var(--width-card);
        scroll-snap-align: start;
      }

      @media (prefers-reduced-motion: reduce) {
        #placesScroll {
          overflow-x: auto;
          overflow-y: auto;
          mask-image: none;
          -webkit-mask-image: none;
        }
        .scroller__inner {
          display: flex;
          flex-wrap: wrap;
          gap: 1.2rem;
          min-width: 0;
          width: 100%;
          height: auto;
          position: static;
        }
        .scroller__inner .accordion-item {
          position: static;
          animation: none;
          flex: 1 1 18rem;
          width: auto;
          height: auto;
        }
      }
    `;
    this.appendChild(style);
  }
}
customElements.define("place-component", HTMLPlaceElement);
