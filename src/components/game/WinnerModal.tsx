"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PartyPopper } from 'lucide-react';

interface WinnerModalProps {
  winnerId: number | null;
  onNewGame: () => void;
}

export function WinnerModal({ winnerId, onNewGame }: WinnerModalProps) {
  return (
    <AlertDialog open={winnerId !== null}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex justify-center mb-4">
            <PartyPopper className="w-16 h-16 text-accent animate-bounce" />
          </div>
          <AlertDialogTitle className="text-center text-3xl font-headline">
            Player {winnerId} Wins!
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center">
            Congratulations! You have conquered the Serpentine Steps.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={onNewGame} className="w-full">
            Play Again
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
