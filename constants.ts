import type { PromptSophistication } from './types';

export const IMAGE_MODEL = 'gemini-pro';

export const PROMPT_SOPHISTICATION_LEVELS: { label: string; value: PromptSophistication }[] = [
  { label: 'Beginner', value: 'Beginner' },
  { label: 'Advanced', value: 'Advanced' },
  { label: 'Expert', value: 'Expert' },
];

export const ASPECT_RATIOS = [
  { label: 'Square', value: '1:1' },
  { label: 'Portrait', value: '9:16' },
  { label: 'Landscape', value: '16:9' },
  { label: 'Wide', value: '4:3' },
  { label: 'Tall', value: '3:4' },
];

export const STYLES = [
  { label: 'Photorealistic', value: 'Photorealistic' },
  { label: 'Artistic', value: 'Artistic' },
  { label: 'Cinematic', value: 'Cinematic' },
  { label: 'Anime', value: 'Anime' },
  { label: 'None', value: 'None' },
];

export const VIDEO_LOADING_MESSAGES = [
  "Warming up the creative engine...",
  "Analyzing your vision...",
  "Rendering initial frames...",
  "Adding artistic touches...",
  "Enhancing quality...",
  "Upscaling to high definition...",
  "Applying final touches...",
  "Almost ready, creating something amazing...",
];

export const PROMPT_EXAMPLES = {
  IMAGE: [
    "A majestic lion with a mane of swirling galaxies, photorealistic.",
    "An enchanted forest where trees have glowing runes, fantasy art.",
    "A sleek, futuristic car racing through a neon-lit city at night.",
    "A serene Japanese garden with a koi pond and cherry blossoms.",
  ],
};