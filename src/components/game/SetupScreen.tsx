"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface SetupScreenProps {
  onSetupComplete: (playerCount: number) => void;
}

export function SetupScreen({ onSetupComplete }: SetupScreenProps) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-md mx-4 shadow-2xl shadow-primary/20">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-center">Serpentine Steps</CardTitle>
          <CardDescription className="text-center pt-2">How many players?</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button variant="secondary" size="lg" onClick={() => onSetupComplete(2)}>2 Players</Button>
          <Button variant="secondary" size="lg" onClick={() => onSetupComplete(3)}>3 Players</Button>
          <Button variant="secondary" size="lg" onClick={() => onSetupComplete(4)}>4 Players</Button>
        </CardContent>
      </Card>
    </div>
  );
}
