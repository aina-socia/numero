export interface FlashcardData {
  id: number;
  chinese: string;
  spanish: string;
}

export interface FlashcardState extends FlashcardData {
  isFlipped: boolean;
}