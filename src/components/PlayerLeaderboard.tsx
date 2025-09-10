import { useState, useEffect } from 'react';

interface Player {
  id: string;
  name: string;
  avatar: string;
  amount: number;
  multiplier: number;
  profit: number;
  isOnline: boolean;
}

interface PlayerLeaderboardProps {
  currentMultiplier: number;
}

export const PlayerLeaderboard = ({ currentMultiplier }: PlayerLeaderboardProps) => {
  const [players, setPlayers] = useState<Player[]>([
    {
      id: '1',
      name: 'Anonymous',
      avatar: '👑',
      amount: 0.0000,
      multiplier: 0,
      profit: 0,
      isOnline: true
    },
    {
      id: '2', 
      name: 'PAve3ga0',
      avatar: '🦊',
      amount: 0.0000,
      multiplier: 0,
      profit: 0,
      isOnline: true
    },
    {
      id: '3',
      name: 'ulrikauwuhein',
      avatar: '🦝',
      amount: 0.0000,
      multiplier: 0,
      profit: 0,
      isOnline: true
    },
    {
      id: '4',
      name: 'sylvvvvvvvia',
      avatar: '🦊',
      amount: 0.0000,
      multiplier: 0,
      profit: 0,
      isOnline: true
    },
    {
      id: '5',
      name: 'Ariel3KovA3',
      avatar: '👑',
      amount: 0.0000,
      multiplier: 0,
      profit: 0,
      isOnline: true
    },
    {
      id: '6',
      name: 'sigurdblackboy',
      avatar: '🦊',
      amount: 0.0000,
      multiplier: 0,
      profit: 0,
      isOnline: true
    },
    {
      id: '7',
      name: 'oriongw',
      avatar: '👑',
      amount: 0.0000,
      multiplier: 0,
      profit: 0,
      isOnline: true
    },
    {
      id: '8',
      name: 'Hin54lla',
      avatar: '🦊',
      amount: 0.0000,
      multiplier: 0,
      profit: 0,
      isOnline: true
    },
    {
      id: '9',
      name: 'ValeeRio7Ben7',
      avatar: '👑',
      amount: 0.0000,
      multiplier: 0,
      profit: 0,
      isOnline: true
    },
    {
      id: '10',
      name: 'Braydenn1',
      avatar: '🦊',
      amount: 0.0001,
      multiplier: 0,
      profit: 0,
      isOnline: false
    }
  ]);

  useEffect(() => {
    // Simulate random player activity
    const interval = setInterval(() => {
      setPlayers(prev => prev.map(player => {
        if (Math.random() < 0.1) { // 10% chance to update each player
          const baseAmount = Math.random() * 0.1;
          const profit = baseAmount * currentMultiplier - baseAmount;
          const profitPercentage = (profit / baseAmount) * 100;
          
          return {
            ...player,
            amount: baseAmount,
            multiplier: currentMultiplier,
            profit: profitPercentage,
            isOnline: Math.random() > 0.2 // 80% chance to be online
          };
        }
        return player;
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [currentMultiplier]);

  return (
    <div className="bg-card border border-border rounded-lg p-4 min-h-[400px]">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Players</h3>
      
      <div className="space-y-2 max-h-[350px] overflow-y-auto">
        {players.map((player) => (
          <div
            key={player.id}
            className="flex items-center justify-between p-2 rounded-md bg-secondary/50 hover:bg-secondary/70 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <span className="text-lg">{player.avatar}</span>
              <div>
                <div className="font-medium text-sm text-foreground flex items-center">
                  {player.name}
                  {player.isOnline && (
                    <div className="w-2 h-2 bg-success rounded-full ml-2 animate-pulse"></div>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  {player.amount.toFixed(4)} Ξ
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className={`text-sm font-semibold ${
                player.profit > 0 ? 'text-success' : 
                player.profit < 0 ? 'text-danger' : 
                'text-muted-foreground'
              }`}>
                {player.profit > 0 ? '+' : ''}{player.profit.toFixed(1)}%
              </div>
              {player.multiplier > 0 && (
                <div className="text-xs text-muted-foreground">
                  @{player.multiplier.toFixed(2)}x
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};