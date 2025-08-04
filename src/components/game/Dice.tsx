"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dices } from 'lucide-react';

interface DiceProps {
  onRoll: (value: number) => void;
  disabled: boolean;
}

export function Dice({ onRoll, disabled }: DiceProps) {
  const [diceValue, setDiceValue] = useState(6);
  const [isRolling, setIsRolling] = useState(false);

  const roll = () => {
    if (disabled || isRolling) return;
    setIsRolling(true);
    let rollCount = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rollCount++;
      if (rollCount > 10) {
        clearInterval(interval);
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalValue);
        setIsRolling(false);
        onRoll(finalValue);
      }
    }, 100);
  };

  return (
    <div className="flex flex-col items-center gap-4 bg-card p-6 rounded-lg">
      <div className="w-24 h-24 bg-background border-2 border-primary rounded-lg flex items-center justify-center">
        <span className="text-5xl font-bold text-accent select-none">{diceValue}</span>
      </div>
      <Button onClick={roll} disabled={disabled || isRolling} size="lg" className="w-full">
        <Dices className="mr-2 h-6 w-6" />
        {isRolling ? 'Rolling...' : 'Roll Dice'}
      </Button>
    </div>
  );
}
