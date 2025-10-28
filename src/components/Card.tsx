import type { CardData } from "../types/card";

interface CardProps {
  card: CardData;
  onFlip: (id: string) => void;
}
