import { ANIMATIONS, EASY, HARD, MEDIUM } from "@/constants";
import { cn } from "@/lib/utils";
import type { Difficulty } from "@/types";
import { Brain, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";

const DIFFICULTIES = [
  {
    type: EASY,
    label: "Easy",
    icon: Sparkles,
    color: "from-green-400 to-emerald-500",
  },
  {
    type: MEDIUM,
    label: "Medium",
    icon: Brain,
    color: "from-blue-400 to-indigo-500",
  },
  {
    type: HARD,
    label: "Hard",
    icon: Zap,
    color: "from-purple-400 to-purple-700",
  },
] as const;

type DifficultySelectorProps = {
  onSelect: (difficulty: Difficulty) => void;
};

function DifficultySelector({ onSelect }: DifficultySelectorProps) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-blue-200 p-4 sm:gap-8 sm:p-8">
      <motion.div
        {...ANIMATIONS.fadeInUp}
        className="flex flex-col w-full gap-6"
      >
        <h2 className="mb-2 text-center text-2xl font-bold text-white sm:mb-4 sm:text-3xl">
          Select Difficulty
        </h2>

        <div className="flex w-full flex-col justify-center sm:flex-row sm:gap-4 gap-3 ">
          {DIFFICULTIES.map(({ type, label, icon: Icon, color }) => (
            <button
              onClick={() => onSelect(type)}
              key={label}
              className={cn(
                "cursor-pointer h-20 sm:size-32 w-full rounded-xl bg-linear-to-b",
                color
              )}
            >
              <div className="flex items-center justify-center gap-2 sm:flex-col">
                <Icon className="size-6 sm:size-8" />
                <span className="text-base font-medium sm:text-lg">
                  {label}
                </span>
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default DifficultySelector;
