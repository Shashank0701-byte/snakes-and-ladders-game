"use client";

import { useState, useEffect } from "react";
import { GameBoard } from "@/components/game/GameBoard";
import { PlayerInfo } from "@/components/game/PlayerInfo";
import { Dice } from "@/components/game/Dice";
import { SetupScreen } from "@/components/game/SetupScreen";
import { WinnerModal } from "@/components/game/WinnerModal";
import { Button } from "@/components/ui/button";
import { SNAKES, LADDERS, WINNING_SQUARE, PLAYER_COLORS } from "@/lib/game-constants";
import { Skeleton } from "@/components/ui/skeleton";

export interface Player {
  id: number;
  position: number;
  color: string;
}

type GameStatus = "setup" | "playing" | "finished";

const LOCAL_STORAGE_KEY = "serpentine-steps-game";

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [gameStatus, setGameStatus] = useState<GameStatus>("setup");
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [winner, setWinner] = useState<Player | null>(null);
  const [isMoving, setIsMoving] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [displayPositions, setDisplayPositions] = useState<Player[]>([]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    try {
      const savedGame = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedGame) {
        const { players, gameStatus, currentPlayerIndex, winner } = JSON.parse(savedGame);
        if (players && gameStatus) {
            setPlayers(players);
            setDisplayPositions(players);
            setGameStatus(gameStatus);
            setCurrentPlayerIndex(currentPlayerIndex || 0);
            setWinner(winner || null);
        }
      }
    } catch (error) {
        console.error("Failed to load game from local storage", error);
        localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  }, [isClient]);

  useEffect(() => {
    if (!isClient || gameStatus === 'setup') return;

    const gameState = {
      players,
      gameStatus,
      currentPlayerIndex,
      winner,
    };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(gameState));
  }, [players, gameStatus, currentPlayerIndex, winner, isClient]);

  useEffect(() => {
    if (gameStatus === 'playing') {
      setDisplayPositions(players);
    }
  }, [players, gameStatus]);


  const handleSetupComplete = (playerCount: number) => {
    const newPlayers: Player[] = Array.from({ length: playerCount }, (_, i) => ({
      id: i + 1,
      position: 1,
      color: PLAYER_COLORS[i % PLAYER_COLORS.length],
    }));
    setPlayers(newPlayers);
    setDisplayPositions(newPlayers);
    setGameStatus("playing");
    setCurrentPlayerIndex(0);
    setWinner(null);
  };
  
  const handleResetGame = () => {
    if(isClient) {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
    setGameStatus('setup');
    setPlayers([]);
    setDisplayPositions([]);
    setCurrentPlayerIndex(0);
    setWinner(null);
  }

  const movePlayer = (diceValue: number) => {
    setIsMoving(true);
    const currentPlayer = players[currentPlayerIndex];
    let newPosition = currentPlayer.position + diceValue;

    if (newPosition > WINNING_SQUARE) {
      newPosition = currentPlayer.position;
    }

    updatePlayerVisualPosition(currentPlayer.id, newPosition);

    setTimeout(() => {
      const positionAfterSnakeOrLadder = SNAKES[newPosition] || LADDERS[newPosition] || newPosition;
      
      if (positionAfterSnakeOrLadder !== newPosition) {
        updatePlayerVisualPosition(currentPlayer.id, positionAfterSnakeOrLadder);
      }
      
      const finalPosition = positionAfterSnakeOrLadder;
      
      setPlayers((prevPlayers) =>
        prevPlayers.map((p) =>
          p.id === currentPlayer.id ? { ...p, position: finalPosition } : p
        )
      );

      setTimeout(() => {
        if (finalPosition === WINNING_SQUARE) {
          setWinner(currentPlayer);
          setGameStatus("finished");
        } else if (diceValue !== 6) {
          setCurrentPlayerIndex((prevIndex) => (prevIndex + 1) % players.length);
        }
        setIsMoving(false);
      }, 1000);
    }, 1000);
  };
  
  const updatePlayerVisualPosition = (playerId: number, position: number) => {
    setDisplayPositions((prevPositions) =>
      prevPositions.map((p) => (p.id === playerId ? { ...p, position } : p))
    );
  };

  if (!isClient) {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <Skeleton className="w-[80vw] h-[80vh] rounded-lg" />
        </div>
    );
  }

  if (gameStatus === "setup") {
    return <SetupScreen onSetupComplete={handleSetupComplete} />;
  }

  return (
    <main className="container mx-auto p-4 flex flex-col lg:flex-row gap-8 items-start">
      <div className="flex-grow w-full">
        <GameBoard players={displayPositions} />
      </div>

      <div className="w-full lg:w-80 lg:sticky lg:top-4 flex flex-col gap-4">
        <PlayerInfo players={players} currentPlayerId={players[currentPlayerIndex]?.id} />
        <Dice onRoll={movePlayer} disabled={isMoving} />
        <Button variant="outline" onClick={handleResetGame}>
          New Game
        </Button>
      </div>
      
      <WinnerModal winnerId={winner?.id ?? null} onNewGame={handleResetGame} />
    </main>
  );
}
