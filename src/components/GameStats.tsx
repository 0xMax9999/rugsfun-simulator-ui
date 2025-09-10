import { useState, useEffect } from 'react';

interface GameStatsProps {
  currentMultiplier: number;
  isGameActive: boolean;
}

export const GameStats = ({ currentMultiplier, isGameActive }: GameStatsProps) => {
  const [gameCount, setGameCount] = useState(1);
  const [lastCrash, setLastCrash] = useState<number | null>(null);
  const [maxMultiplier, setMaxMultiplier] = useState(1.0);

  useEffect(() => {
    if (currentMultiplier > maxMultiplier) {
      setMaxMultiplier(currentMultiplier);
    }
  }, [currentMultiplier, maxMultiplier]);

  const handleGameEnd = (finalMultiplier: number) => {
    setLastCrash(finalMultiplier);
    setGameCount(prev => prev + 1);
    setMaxMultiplier(1.0);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="text-sm text-muted-foreground">Game #</div>
        <div className="text-2xl font-bold text-foreground">{gameCount}</div>
      </div>
      
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="text-sm text-muted-foreground">Last Crash</div>
        <div className={`text-2xl font-bold ${
          lastCrash && lastCrash < 1 ? 'text-danger' : 'text-warning'
        }`}>
          {lastCrash ? `${lastCrash.toFixed(3)}x` : '-'}
        </div>
      </div>
      
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="text-sm text-muted-foreground">Max This Round</div>
        <div className={`text-2xl font-bold ${
          maxMultiplier > 2 ? 'text-success' : 'text-foreground'
        }`}>
          {maxMultiplier.toFixed(3)}x
        </div>
      </div>
    </div>
  );
};