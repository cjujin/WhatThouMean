export interface TranslationRequest {
  text: string;
  intensity?: 'literal' | 'modern' | 'slang';
}

export interface TranslationResponse {
  original: string;
  modern: string;
  confidence?: number; // Later feature
}