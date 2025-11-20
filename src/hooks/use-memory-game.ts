import { EMOJIS } from "@/constants";
import type { Card } from "@/types";
import { useEffect, useState } from "react";

export const createShuffledCards = () => {
  return [...EMOJIS, ...EMOJIS]
    .sort(() => Math.random() - 0.5)
    .map((emoji, index) => ({
      id: index,
      emoji,
      isFlipped: false,
      isMatched: false,
    }));
};

export function useMemoryGame() {
  const [cards, setCards] = useState<Card[]>([]);

  const initializeGame = () => {
    setCards(createShuffledCards());
  };

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(initializeGame, []);

  return {
    cards,
    resetGame: initializeGame,
  };
}
