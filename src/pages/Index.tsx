import { useState } from 'react';
import { AnimatedGraph } from '@/components/AnimatedGraph';
import { PlayerLeaderboard } from '@/components/PlayerLeaderboard';
import { GameStats } from '@/components/GameStats';

const Index = () => {
  const [currentMultiplier, setCurrentMultiplier] = useState(1.0);
  const [isGameActive, setIsGameActive] = useState(false);

  const handleMultiplierChange = (multiplier: number) => {
    setCurrentMultiplier(multiplier);
  };

  const handleGameEnd = (finalMultiplier: number) => {
    setIsGameActive(false);
    console.log(`Game ended at ${finalMultiplier}x`);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-success to-warning bg-clip-text text-transparent mb-4">
            Crash Game Simulator
          </h1>
          <p className="text-lg text-muted-foreground">
            Watch the multiplier rise and fall with dynamic animations
          </p>
        </div>

        {/* Game Stats */}
        <GameStats currentMultiplier={currentMultiplier} isGameActive={isGameActive} />

        {/* Main Game Area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Graph Section */}
          <div className="lg:col-span-3">
            <div className="bg-card border border-border rounded-lg p-6">
              <AnimatedGraph
                width={800}
                height={400}
                onMultiplierChange={handleMultiplierChange}
                onGameEnd={handleGameEnd}
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <PlayerLeaderboard currentMultiplier={currentMultiplier} />
          </div>
        </div>

        {/* Game Instructions */}
        <div className="mt-8 bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-foreground">How it Works</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Click "Start Game" to begin the animation</p>
            <p>• The graph will rise and fall based on predefined peak points</p>
            <p>• Rising speed depends on the target multiplier (higher targets = faster rise)</p>
            <p>• Red lines indicate crashes (multiplier drops below 1x)</p>
            <p>• Green lines show profitable runs</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
