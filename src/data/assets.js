// Shared identity and gallery assets. Keep public URLs in one place.
export const ASSETS = Object.freeze({
  brandOnLight: "/img/branding/LogojeypeehWhite.png",
  brandOnDark: "/img/branding/LogoJeypeeh.png",
  boing: "/img/work/boing/boing-logo.png",
  volts: "/img/work/volts/volts-logo.webp",
  myspa2: "/img/work/myspa2/myspa2-icon.png",
  ecoReco: "/img/work/ecoreco/ecoreco-brand.webp",
  musicCover: "/img/music/febdiss-cover.webp",
});

export const PERSONAL_PHOTOS = Object.freeze([
  { src: "/img/about/jp1.jpeg", es: "Atardecer en la montaña", en: "Mountain sunset" },
  { src: "/img/about/jp2.jpeg", es: "Aventura en la montaña", en: "Mountain adventure" },
  { src: "/img/about/jp3.jpeg", es: "Entre los árboles", en: "Among the trees" },
]);

export const skillAsset = (file) => `/img/skills/${file}`;
