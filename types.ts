export enum GenerationMode {
  IMAGE = 'IMAGE',
}

export type PromptSophistication = 'Beginner' | 'Advanced' | 'Expert';

export interface InputImage {
  name: string;
  type: string;
  base64: string;
}

export interface OutputResult {
  type: 'image' | 'video';
  url: string;
  prompt: string;
  model: string;
}