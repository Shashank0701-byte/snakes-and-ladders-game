"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Player } from "@/app/page";
import { User } from "lucide-react";

interface PlayerInfoProps {
  players: Player[];
  currentPlayerId: number;
}

export function PlayerInfo({ players, currentPlayerId }: PlayerInfoProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Player Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {players.map((player, index) => (
          <div key={player.id}>
            <div className={`flex justify-between items-center p-3 rounded-md transition-all ${player.id === currentPlayerId ? 'bg-primary/30' : ''}`}>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full border-2" style={{ backgroundColor: player.color, borderColor: player.id === currentPlayerId ? 'hsl(var(--accent))' : 'transparent'  }}></div>
                <span className="font-semibold">Player {player.id}</span>
              </div>
              <span className="font-mono text-lg">{player.position}</span>
              {player.id === currentPlayerId && <User className="w-5 h-5 text-accent" />}
            </div>
            {index < players.length - 1 && <Separator />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
