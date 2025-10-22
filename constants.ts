

import { ArtStyle, ColorPalette } from './types';

export const ART_STYLES = [
  { id: ArtStyle.VIBRANT_FUTURISM, name: 'Vibrant Futurism' },
  { id: ArtStyle.DREAMY_WATERCOLOR, name: 'Dreamy Watercolor' },
  { id: ArtStyle.NEO_MINIMALISM, name: 'Neo-Minimalism' },
  { id: ArtStyle.CYBERPUNK_GLOW, name: 'Cyberpunk Glow' },
  { id: ArtStyle.ETHEREAL_FANTASY, name: 'Ethereal Fantasy' },
  { id: ArtStyle.SURREAL_ABSTRACTION, name: 'Surreal Abstraction' },
];

export const COLOR_PALETTES = [
  { id: ColorPalette.SUNSET_VIBES, name: 'Sunset Vibes' },
  { id: ColorPalette.OCEANIC_BLUES, name: 'Oceanic Blues' },
  { id: ColorPalette.FOREST_GREENS, name: 'Forest Greens' },
  { id: ColorPalette.NEON_NIGHTS, name: 'Neon Nights' },
  { id: ColorPalette.PASTEL_DREAMS, name: 'Pastel Dreams' },
  { id: ColorPalette.MONOCHROME_ELEGANCE, name: 'Monochrome Elegance' },
];

export const ICONS: { [key: string]: string[] } = {
  HAPPY: [ 'M9 9.00001C9.55228 9.00001 10 8.55229 10 8.00001C10 7.44772 9.55228 7.00001 9 7.00001C8.44772 7.00001 8 7.44772 8 8.00001C8 8.55229 8.44772 9.00001 9 9.00001Z', 'M15 9.00001C15.5523 9.00001 16 8.55229 16 8.00001C16 7.44772 15.5523 7.00001 15 7.00001C14.4477 7.00001 14 7.44772 14 8.00001C14 8.55229 14.4477 9.00001 15 9.00001Z', 'M8 13C8.5 15.5 15.5 15.5 16 13', ],
  SAD: [ 'M9 10C9.55228 10 10 9.55228 10 9C10 8.44772 9.55228 8 9 8C8.44772 8 8 8.44772 8 9C8 9.55228 8.44772 10 9 10Z', 'M15 10C15.5523 10 16 9.55228 16 9C16 8.44772 15.5523 8 15 8C14.4477 8 14 8.44772 14 9C14 9.55228 14.4477 10 15 10Z', 'M16 14C15.5 11.5 8.5 11.5 8 14', ],
  ANGRY: [ 'M7 10L9 8', 'M17 10L15 8', 'M16 15C15.5 12.5 8.5 12.5 8 15', ],
  CALM: [ 'M9 9.00001C9.55228 9.00001 10 8.55229 10 8.00001C10 7.44772 9.55228 7.00001 9 7.00001C8.44772 7.00001 8 7.44772 8 8.00001C8 8.55229 8.44772 9.00001 9 9.00001Z', 'M15 9.00001C15.5523 9.00001 16 8.55229 16 8.00001C16 7.44772 15.5523 7.00001 15 7.00001C14.4477 7.00001 14 7.44772 14 8.00001C14 8.55229 14.4477 9.00001 15 9.00001Z', 'M8 14H16', ],
  EXCITED: [ 'M9 8L10 7L11 8L10 9L9 8Z', 'M15 8L14 7L13 8L14 9L15 8Z', 'M7 12C7 16 17 16 17 12C17 11 7 11 7 12Z', ],
  MYSTERIOUS: [ 'M9 9.00001C9.55228 9.00001 10 8.55229 10 8.00001C10 7.44772 9.55228 7.00001 9 7.00001C8.44772 7.00001 8 7.44772 8 8.00001C8 8.55229 8.44772 9.00001 9 9.00001Z', 'M12 14.5C14 13 15.5 14 16 14', 'M8 14C9 14 10 15 12 14.5', 'M15 8C15.5523 8 16 7.55228 16 7C16 6.44772 15.5523 6 15 6C14.4477 6 14 6.44772 14 7C14 7.55228 14.4477 8 15 8Z', ],
  BITTERSWEET: [ 'M9 9.00001C9.55228 9.00001 10 8.55229 10 8.00001C10 7.44772 9.55228 7.00001 9 7.00001C8.44772 7.00001 8 7.44772 8 8.00001C8 8.55229 8.44772 9.00001 9 9.00001Z', 'M8 13C8.5 15.5 15.5 15.5 16 13', 'M15 11L15 10', 'M15 9.00001C15.5523 9.00001 16 8.55229 16 8.00001C16 7.44772 15.5523 7.00001 15 7.00001C14.4477 7.00001 14 7.44772 14 8.00001C14 8.55229 14.4477 9.00001 15 9.00001Z', ],
  ANXIOUS_ENERGY: [ 'M9 9L8 8', 'M9 8L8 9', 'M15 9L14 8', 'M15 8L14 9', 'M7 15L8 14L9 15L10 14L11 15L12 14L13 15L14 14L15 15L16 14L17 15', ],
  PEACEFUL_CURIOSITY: [ 'M9 9.00001C9.55228 9.00001 10 8.55229 10 8.00001C10 7.44772 9.55228 7.00001 9 7.00001C8.44772 7.00001 8 7.44772 8 8.00001C8 8.55229 8.44772 9.00001 9 9.00001Z', 'M8 14H16', 'M14 8C14 7.44772 14.4477 7 15 7C15.5523 7 16 7.44772 16 8C16 8.55228 15.5523 9 15 9', ],
  CREATIVE_SPARK: [ 'M9 9.00001C9.55228 9.00001 10 8.55229 10 8.00001C10 7.44772 9.55228 7.00001 9 7.00001C8.44772 7.00001 8 7.44772 8 8.00001C8 8.55229 8.44772 9.00001 9 9.00001Z', 'M15 9.00001C15.5523 9.00001 16 8.55229 16 8.00001C16 7.44772 15.5523 7.00001 15 7.00001C14.4477 7.00001 14 7.44772 14 8.00001C14 8.55229 14.4477 9.00001 15 9.00001Z', 'M8 13C8.5 15.5 15.5 15.5 16 13', 'M12 6V5', 'M10 4L14 4', 'M10 6L14 6' ],
  NOSTALGIC_LONGING: ['M12 7V12', 'M12 12L15 14'],
  TRIUMPHANT_PRIDE: ['M5 16L7 8L12 11L17 8L19 16H5Z'],
  WHIMSICAL_WONDER: ['M12 12C12 12 14 10 16 12C18 14 16 16 14 16C12 16 10 14 10 12C10 10 12 8 14 8C16 8 18 10 18 12'],
  GOTHIC_ROMANCE: ['M12 14C10 14 9 13 9 12C9 11 10 10 12 10C14 10 15 11 15 12C15 13 14 14 12 14Z', 'M12 10C11 8 13 8 12 10', 'M10 12C8 13 8 11 10 12', 'M14 12C16 11 16 13 14 12', 'M12 14C11 16 13 16 12 14'],
  COSMIC_AWE: ['M16.5 12C16.5 14.4853 14.4853 16.5 12 16.5C9.51472 16.5 7.5 14.4853 7.5 12C7.5 9.51472 9.51472 7.5 12 7.5C14.4853 7.5 16.5 9.51472 16.5 12Z', 'M6 15C9 12 15 12 18 15'],
  CUSTOM_TEXT: ['M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'],
  FUSED: ['M10 14a4 4 0 0 1 4-4h4a4 4 0 0 1 0 8h-4a4 4 0 0 1-4-4z', 'M6 10a4 4 0 0 1 4-4h4a4 4 0 0 1 0 8H10a4 4 0 0 1-4-4z'],
};

export const STICKERS: { [key: string]: string } = {
  DIAMOND_HANDS: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g style="stroke: white; stroke-width: 4; fill: transparent; stroke-linecap: round; stroke-linejoin: round;"><path d="M30 90 L10 70 L20 40 L50 10 L80 40 L90 70 Z" /><path d="M10 70 L50 70 L90 70 L50 90 Z" /><path d="M20 40 L50 70 L80 40" /><path d="M50 10 L50 70" /></g></svg>`,
  ROCKET: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g style="stroke: white; stroke-width: 4; fill: transparent; stroke-linecap: round; stroke-linejoin: round;"><path d="M50 10 L70 40 L30 40 Z" /><path d="M40 40 L60 40 L60 80 L40 80 Z" /><path d="M40 80 L30 90 L70 90 L60 80" /><path d="M45 50 C 40 60, 60 70, 55 80" style="stroke-width: 2;"/></g></svg>`,
  PAINT_PALETTE: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g style="stroke: white; stroke-width: 4; fill: transparent; stroke-linecap: round; stroke-linejoin: round;"><path d="M50 10 C 90 10, 90 60, 50 90 C 10 90, 10 60, 20 30 C 30 10, 50 10, 50 10 Z" /><circle cx="35" cy="35" r="5" style="fill: #FF6347;"/><circle cx="65" cy="30" r="5" style="fill: #4682B4;"/><circle cx="70" cy="55" r="5" style="fill: #32CD32;"/><path d="M25 50 C 15 50, 15 50, 20 40" /></g></svg>`,
  LIGHTBULB: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g style="stroke: white; stroke-width: 4; fill: transparent; stroke-linecap: round; stroke-linejoin: round;"><path d="M50 10 C 30 10, 20 30, 20 50 C 20 75, 40 80, 50 80 C 60 80, 80 75, 80 50 C 80 30, 70 10, 50 10 Z" /><path d="M40 80 L60 80 L60 90 L40 90 Z" /><path d="M45 90 L55 90" /><path d="M40 50 L60 50" /><path d="M50 40 L50 60" /></g></svg>`,
  CRYING_LAUGHING: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g style="stroke: white; stroke-width: 4; fill: transparent; stroke-linecap: round; stroke-linejoin: round;"><path d="M50 90 C 70 90, 85 75, 85 55" /><path d="M50 90 C 30 90, 15 75, 15 55" /><path d="M20 40 C 30 30, 40 35, 45 40" /><path d="M80 40 C 70 30, 60 35, 55 40" /><path d="M25 25 C 20 30, 25 35, 30 35" style="stroke: #67e8f9;" /><path d="M75 25 C 80 30, 75 35, 70 35" style="stroke: #67e8f9;" /></g></svg>`,
  MIND_BLOWN: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g style="stroke: white; stroke-width: 4; fill: transparent; stroke-linecap: round; stroke-linejoin: round;"><path d="M50 10 L 40 20 L 50 30 L 60 20 Z" style="fill: #facc15;" /><path d="M50 30 C 50 30, 30 40, 20 50 C 10 60, 20 80, 50 90 C 80 80, 90 60, 80 50 C 70 40, 50 30, 50 30 Z" /><path d="M35 60 C 40 65, 45 60, 35 60" /><path d="M65 60 C 60 65, 55 60, 65 60" /><path d="M40 75 C 50 85, 60 75, 40 75" /></g></svg>`,
};


export const MOODS = [
  {
    id: 'HAPPY',
    name: 'Happy',
    prompt: 'A joyful, vibrant explosion of light and color, radiating pure happiness and energy.',
    iconId: 'HAPPY',
  },
  {
    id: 'SAD',
    name: 'Sad',
    prompt: 'A melancholic and somber scene, perhaps with gentle rain or soft, muted tones, evoking a sense of longing and introspection.',
    iconId: 'SAD',
  },
  {
    id: 'ANGRY',
    name: 'Angry',
    prompt: 'A chaotic and fiery masterpiece, with sharp angles, bold strokes, and intense, clashing colors representing rage and fury.',
    iconId: 'ANGRY',
  },
  {
    id: 'CALM',
    name: 'Calm',
    prompt: 'A serene and tranquil landscape of peace, with smooth textures, gentle gradients, and a harmonious composition that soothes the soul.',
    iconId: 'CALM',
  },
  {
    id: 'EXCITED',
    name: 'Excited',
    prompt: 'An energetic and electric visual, bursting with dynamic lines, bright flashes of light, and a palpable sense of anticipation and thrill.',
    iconId: 'EXCITED',
  },
  {
    id: 'MYSTERIOUS',
    name: 'Mysterious',
    prompt: 'A deep, enigmatic scene shrouded in fog and shadows, with hidden details and an alluring sense of the unknown and magical.',
    iconId: 'MYSTERIOUS',
  },
  {
    id: 'BITTERSWEET',
    name: 'Bittersweet',
    prompt: "A poignant blend of joy and sorrow, where soft, warm light filters through a gentle rain, creating a spectrum of muted pastels and glistening highlights.",
    iconId: 'BITTERSWEET',
  },
  {
    id: 'ANXIOUS_ENERGY',
    name: 'Anxious Energy',
    prompt: "A chaotic yet captivating scene of crackling neon energy and sharp, fragmented shapes, representing a mind buzzing with nervous excitement and anticipation.",
    iconId: 'ANXIOUS_ENERGY',
  },
  {
    id: 'PEACEFUL_CURIOSITY',
    name: 'Peaceful Curiosity',
    prompt: "A serene, dreamlike landscape where glowing, ethereal forms drift through a tranquil twilight, inviting quiet exploration and wonder of the unknown.",
    iconId: 'PEACEFUL_CURIOSITY',
  },
  {
    id: 'CREATIVE_SPARK',
    name: 'Creative Spark',
    prompt: "An electrifying burst of inspiration, visualized as a supernova of brilliant colors and dynamic, flowing lines that converge into a single, luminous point of pure creation.",
    iconId: 'CREATIVE_SPARK',
  },
  {
    id: 'NOSTALGIC_LONGING',
    name: 'Nostalgic Longing',
    prompt: "A hazy, dreamlike memory captured in soft focus, with faded, sepia-toned colors and gentle light leaks, evoking a bittersweet ache for a time long past.",
    iconId: 'NOSTALGIC_LONGING',
  },
  {
    id: 'TRIUMPHANT_PRIDE',
    name: 'Triumphant Pride',
    prompt: "A majestic and powerful scene bathed in golden, divine light, with sharp, heroic lines and a sense of victorious accomplishment and unshakeable confidence.",
    iconId: 'TRIUMPHANT_PRIDE',
  },
  {
    id: 'WHIMSICAL_WONDER',
    name: 'Whimsical Wonder',
    prompt: "A surreal, enchanting world brimming with playful absurdity and vibrant, candy-like colors, where floating islands and fantastical creatures inspire pure, childlike awe.",
    iconId: 'WHIMSICAL_WONDER',
  },
  {
    id: 'GOTHIC_ROMANCE',
    name: 'Gothic Romance',
    prompt: "A dark and passionate scene of dramatic shadows and deep crimson hues, where elegant, melancholic beauty is intertwined with a sense of tragic, eternal love.",
    iconId: 'GOTHIC_ROMANCE',
  },
  {
    id: 'COSMIC_AWE',
    name: 'Cosmic Awe',
    prompt: "A breathtaking view of a spiraling nebula and distant galaxies, filled with deep blues, purples, and the brilliant light of a billion stars, inspiring a profound sense of infinite possibility.",
    iconId: 'COSMIC_AWE',
  },
  {
    id: 'CUSTOM',
    name: 'Custom',
    prompt: 'Describe your own mood and inspiration.',
    iconId: 'CUSTOM_TEXT',
  },
];

export const FUSION_UNLOCK_COUNT = 4;
