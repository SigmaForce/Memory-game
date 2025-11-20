import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

const CARD_STYLES = {
  base: "absolute flex h-full w-full items-center justify-center rounded-xl border-2 backface-hidden",
  back: "border-white/20 bg-pink",
  front:
    "rotate-y-180 border-purple-200 bg-white sm:text-4xl text-2xl xs:text-3xl",
};

type CardProps = {
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
};

function Card({ emoji, isFlipped, isMatched, onClick }: CardProps) {
  return (
    <div
      className="relative h-16 w-16 cursor-pointer xs:h-20 xs:w-20 sm:h-24 sm:w-24"
      onClick={onClick}
    >
      <div
        className={cn(
          `preserve-3d h-full w-full transition-transform duration-500`,
          isFlipped && "rotate-y-180"
        )}
      >
        <div className={cn(CARD_STYLES.base, CARD_STYLES.back)}>
          <Sparkles className="size-6 sm:size-8 animate-pulse text-white" />
        </div>
        <div
          className={cn(
            CARD_STYLES.base,
            CARD_STYLES.front,
            isMatched && "bg-gray-300"
          )}
        >
          {emoji}
        </div>
      </div>
    </div>
  );
}

export default Card;
