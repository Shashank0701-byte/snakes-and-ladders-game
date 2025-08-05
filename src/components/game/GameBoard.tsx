"use client";

import { BOARD_SIZE, SNAKES, LADDERS, WINNING_SQUARE, getSquareCoordinates } from "@/lib/game-constants";
import type { Player } from "@/app/page";
import { PlayerPiece } from "./PlayerPiece";
import { Crown } from "lucide-react";

function Snake({ start, end }: { start: number; end: number }) {
  const startCoords = getSquareCoordinates(start);
  const endCoords = getSquareCoordinates(end);

  const startX = parseFloat(startCoords.left) + 5;
  const startY = parseFloat(startCoords.top) + 5;
  const endX = parseFloat(endCoords.left) + 5;
  const endY = parseFloat(endCoords.top) + 5;

  const controlX = (startX + endX) / 2 + (startY - endY) * 0.3;
  const controlY = (startY + endY) / 2 + (endX - startX) * 0.3;
  
  const angle = (Math.atan2(endY - controlY, endX - controlX) * 180 / Math.PI) + 90;

  return (
    <>
      <path
        d={`M ${startX},${startY} Q ${controlX},${controlY} ${endX},${endY}`}
        stroke="url(#snakeGradient)"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <g transform={`translate(${endX}, ${endY}) rotate(${angle})`}>
        <path d="M -1.5,-1 C -1.5,-2 1.5,-2 1.5,-1 L 0,1.5 Z" fill="url(#snakeGradient)"/>
      </g>
    </>
  );
}

function Ladder({ start, end }: { start: number; end: number }) {
    const startCoords = getSquareCoordinates(start);
    const endCoords = getSquareCoordinates(end);

    const startX = parseFloat(startCoords.left) + 5;
    const startY = parseFloat(startCoords.top) + 5;
    const endX = parseFloat(endCoords.left) + 5;
    const endY = parseFloat(endCoords.top) + 5;
    
    const angle = Math.atan2(endY - startY, endX - startX);
    const rungCount = Math.floor(Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2)) / 5);

    const dx = (endX - startX) / (rungCount + 1);
    const dy = (endY - startY) / (rungCount + 1);

    const perpDx = Math.cos(angle + Math.PI / 2) * 1.5;
    const perpDy = Math.sin(angle + Math.PI / 2) * 1.5;

    return (
       <>
          <line x1={startX - perpDx} y1={startY - perpDy} x2={endX - perpDx} y2={endY - perpDy} stroke="#ca8a04" strokeWidth="0.5" />
          <line x1={startX + perpDx} y1={startY + perpDy} x2={endX + perpDx} y2={endY + perpDy} stroke="#ca8a04" strokeWidth="0.5" />
          {Array.from({ length: rungCount }).map((_, i) => (
              <line 
                  key={i}
                  x1={startX + dx * (i + 1) - perpDx} 
                  y1={startY + dy * (i + 1) - perpDy}
                  x2={startX + dx * (i + 1) + perpDx}
                  y2={startY + dy * (i + 1) + perpDy}
                  stroke="#ca8a04"
                  strokeWidth="0.5"
              />
          ))}
      </>
    );
}

export function GameBoard({ players }: { players: Player[] }) {
  const visualSquares = [];
  for (let i = 0; i < 10; i++) {
    const row = [];
    for (let j = 0; j < 10; j++) {
      let squareNum = (BOARD_SIZE * BOARD_SIZE) - (i * BOARD_SIZE) - j;
      row.push(squareNum);
    }
    if (i % 2 !== 0) {
      row.reverse();
    }
    visualSquares.push(...row);
  }
  visualSquares.reverse();

  return (
    <div className="relative aspect-square w-full max-w-[70vh] lg:max-w-[80vh] mx-auto bg-card rounded-lg shadow-2xl shadow-primary/20 border-4 border-primary/50">
      <div className="grid grid-cols-10 grid-rows-10 h-full">
        {visualSquares.map((num) => (
          <div key={num} className="border border-secondary/50 flex items-center justify-center relative">
            <span className="text-xs sm:text-sm font-bold text-muted-foreground opacity-50">{num}</span>
            {num === WINNING_SQUARE && <Crown className="absolute text-yellow-400 w-6 h-6 animate-pulse" />}
          </div>
        ))}
      </div>

      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="snakeGradient" gradientTransform="rotate(90)">
              <stop offset="0%" stopColor="#f87171" />
              <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
        </defs>
        {Object.entries(SNAKES).map(([start, end]) => (
          <Snake key={`snake-${start}`} start={parseInt(start)} end={end} />
        ))}
        {Object.entries(LADDERS).map(([start, end]) => (
          <Ladder key={`ladder-${start}`} start={parseInt(start)} end={end} />
        ))}
      </svg>
      
      {players.map((player) => (
        <PlayerPiece
          key={player.id}
          playerId={player.id}
          position={player.position}
          color={player.color}
        />
      ))}
    </div>
  );
}
