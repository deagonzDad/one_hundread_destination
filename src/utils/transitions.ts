import type {
  TransitionAnimationPair,
  TransitionDirectionalAnimations,
} from "astro";

const KeyFrameNames = {
  fadeIn: "vt-fade-in",
  fadeOut: "vt-fade-out",
  homeMapOut: "vt-home-map-out",
  homeMapIn: "vt-home-map-in",
  headerIn: "vt-header-in",
  headerOut: "vt-header-out",
  contentForwardOld: "vt-content-forward-old",
  contentForwardNew: "vt-content-forward-new",
  contentBackOld: "vt-content-back-old",
  contentBackNew: "vt-content-back-new",
  cardSwipeForwardOld: "vt-card-swipe-forward-old",
  cardSwipeForwardNew: "vt-card-swipe-forward-new",
  cardSwipeBackOld: "vt-card-swipe-back-old",
  cardSwipeBackNew: "vt-card-swipe-back-new",
} as const;

const EASE_OUT_EXPO = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_IN_OUT = "cubic-bezier(0.4, 0, 0.2, 1)";

const HomeStageForward: TransitionAnimationPair = {
  old: {
    name: KeyFrameNames.homeMapOut,
    duration: "300ms",
    easing: EASE_IN_OUT,
    fillMode: "both",
  },
  new: {
    name: KeyFrameNames.homeMapIn,
    duration: "340ms",
    easing: EASE_OUT_EXPO,
    fillMode: "both",
  },
};

export const IndexLayoutAnimation: TransitionDirectionalAnimations = {
  forwards: HomeStageForward,
  backwards: HomeStageForward,
};

const TextCrossfade: TransitionAnimationPair = {
  old: {
    name: KeyFrameNames.fadeOut,
    duration: "260ms",
    easing: EASE_IN_OUT,
    fillMode: "both",
  },
  new: {
    name: KeyFrameNames.fadeIn,
    duration: "300ms",
    easing: EASE_OUT_EXPO,
    fillMode: "both",
  },
};

export const TextAnimationMix: TransitionDirectionalAnimations = {
  forwards: TextCrossfade,
  backwards: TextCrossfade,
};

const HeaderTransition: TransitionAnimationPair = {
  old: {
    name: KeyFrameNames.headerOut,
    duration: "260ms",
    easing: EASE_IN_OUT,
    fillMode: "both",
  },
  new: {
    name: KeyFrameNames.headerIn,
    duration: "320ms",
    easing: EASE_OUT_EXPO,
    fillMode: "both",
  },
};

export const HeaderAnimation: TransitionDirectionalAnimations = {
  forwards: HeaderTransition,
  backwards: HeaderTransition,
};

const ContentForward: TransitionAnimationPair = {
  old: {
    name: KeyFrameNames.contentForwardOld,
    duration: "280ms",
    easing: EASE_IN_OUT,
    fillMode: "both",
  },
  new: {
    name: KeyFrameNames.contentForwardNew,
    duration: "340ms",
    easing: EASE_OUT_EXPO,
    fillMode: "both",
  },
};

const ContentBackward: TransitionAnimationPair = {
  old: {
    name: KeyFrameNames.contentBackOld,
    duration: "280ms",
    easing: EASE_IN_OUT,
    fillMode: "both",
  },
  new: {
    name: KeyFrameNames.contentBackNew,
    duration: "340ms",
    easing: EASE_OUT_EXPO,
    fillMode: "both",
  },
};

export const PageContentAnimation: TransitionDirectionalAnimations = {
  forwards: ContentForward,
  backwards: ContentBackward,
};

const CardSwipeForward: TransitionAnimationPair = {
  old: {
    name: KeyFrameNames.cardSwipeForwardOld,
    duration: "320ms",
    easing: EASE_IN_OUT,
    fillMode: "both",
  },
  new: {
    name: KeyFrameNames.cardSwipeForwardNew,
    duration: "380ms",
    easing: EASE_OUT_EXPO,
    fillMode: "both",
  },
};

const CardSwipeBackward: TransitionAnimationPair = {
  old: {
    name: KeyFrameNames.cardSwipeBackOld,
    duration: "320ms",
    easing: EASE_IN_OUT,
    fillMode: "both",
  },
  new: {
    name: KeyFrameNames.cardSwipeBackNew,
    duration: "380ms",
    easing: EASE_OUT_EXPO,
    fillMode: "both",
  },
};

export const CityCardSwipeAnimation: TransitionDirectionalAnimations = {
  forwards: CardSwipeForward,
  backwards: CardSwipeBackward,
};
