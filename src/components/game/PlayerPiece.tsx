"use client";

import { getSquareCoordinates } from "@/lib/game-constants";

interface PlayerPieceProps {
  playerId: number;
  position: number;
  color: string;
}

export function PlayerPiece({ position, color, playerId }: PlayerPieceProps) {
  const { top, left } = getSquareCoordinates(position);

  return (
    <div
      className="absolute w-[8%] h-[8%] rounded-full flex items-center justify-center transition-all duration-1000 ease-in-out"
      style={{
        top,
        left,
        backgroundColor: color,
        transform: "translate(10%, 10%)",
        boxShadow: `0 0 10px ${color}, 0 0 20px ${color}`,
        border: '2px solid rgba(255, 255, 255, 0.8)',
        zIndex: 10 + position
      }}
    >
       <span className="text-white font-bold text-sm select-none">{playerId}</span>
    </div>
  );
}
