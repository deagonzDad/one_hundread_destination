import {
  QUERYSTRING_CONTINENT,
  QUERYSTRING_COUNTRY_NAME,
  QUERYSTRING_PLACE_TO_VISIT,
} from "@constants/worldMapConstants";
import { generateUrl } from "./urlGenerator";
import { getCityMotif } from "./RandomFiller";
import { SetDataAttributes } from "./DataParsers";
import "@utils/SelectorCityWComponent";
import type { HTMLPointerElement } from "./PointerWComponent";

const Selectors = {
  CONTINENT_IMG: "#continentImg",
  SELECTOR_CITY: "#selectorCityCtn",
  CITY_HEADING: "#cityHeading",
  PLACE_IMG: "#placeImg",
} as const;

class HTMLPlaceElement extends HTMLElement {
  public country: string | null = null;
  public place: string | null = null;
  public continent: string | null = null;

  private _placeImg: HTMLImageElement | null = null;
  private _handlePlaceImgError: () => void = () => {
    if (!this._placeImg) return;
    this._placeImg.removeEventListener("error", this._handlePlaceImgError);
    this._applyFallbackImage(this._placeImg);
  };

  connectedCallback() {
    const continentImgCtn = this.querySelector(
      Selectors.CONTINENT_IMG,
    ) as HTMLPointerElement | null;
    this._resolveDestinationParams();
    this._setTitle();
    this._setupPlaceImage();
    if (continentImgCtn) {
      this._setImagePoint(continentImgCtn);
      this._setPointerCoords(continentImgCtn);
    }
    this._setSelectorCity();
  }

  disconnectedCallback() {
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

    const urlParams = new URLSearchParams(window.location.search);
    this.place = urlParams.get(QUERYSTRING_PLACE_TO_VISIT);
    this.country = urlParams.get(QUERYSTRING_COUNTRY_NAME);
    const rawContinent = urlParams.get(QUERYSTRING_CONTINENT);
    this.continent = rawContinent === "Australia" ? "Oceania" : rawContinent;
  }

  private _setImagePoint(continentCtn: HTMLPointerElement) {
    const imgUrl = `images/continents/${this.continent}.webp`;
    SetDataAttributes(continentCtn, {
      imgSrc: generateUrl(imgUrl),
      altDesc: `A stylized image of the continent of ${this.continent}`,
    });
  }

  private _setPointerCoords(continentCtn: HTMLPointerElement) {
    const precomputedX = this.dataset.x;
    const precomputedY = this.dataset.y;
    if (precomputedX && precomputedY) {
      SetDataAttributes(continentCtn, { x: precomputedX, y: precomputedY });
    }
  }

  private _setSelectorCity() {
    const selectorCtn = this.querySelector(Selectors.SELECTOR_CITY);
    if (!selectorCtn) return;
    const motif = getCityMotif(this.place ?? "");
    const selectorCity = document.createElement("selector-city");
    SetDataAttributes(selectorCity, {
      placeKey: this.place ?? "",
      countryKey: this.country?.toLowerCase().replace(/\s/g, "-") ?? "",
      continentName: this.continent ?? "",
      placeName: this.country ?? "",
      staticBadge: "true",
      climate: motif.climate,
      tempWidth: motif.tempWidth,
      firstLineMain: motif.mainColor,
      firstLineSecondary: motif.secondaryColor,
      secondLine: `${motif.dotPattern}`,
      thirdLine: motif.ring,
    });
    selectorCtn.replaceChildren(selectorCity);
  }

  private _setupPlaceImage() {
    this._placeImg = this.querySelector(
      Selectors.PLACE_IMG,
    ) as HTMLImageElement | null;
    if (!this._placeImg || !this.dataset.place) return;
    this._placeImg.removeEventListener("error", this._handlePlaceImgError);
    this._placeImg.addEventListener("error", this._handlePlaceImgError, {
      once: true,
    });
    if (this._placeImg.complete && this._placeImg.naturalWidth === 0) {
      this._placeImg.removeEventListener("error", this._handlePlaceImgError);
      this._applyFallbackImage(this._placeImg);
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
}

customElements.define("place-component", HTMLPlaceElement);
