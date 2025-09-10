import { useEffect, useRef, useState, useCallback } from 'react';

interface Point {
  x: number;
  y: number;
  multiplier: number;
}

interface AnimatedGraphProps {
  width?: number;
  height?: number;
  onMultiplierChange?: (multiplier: number) => void;
  onGameEnd?: (finalMultiplier: number) => void;
}

export const AnimatedGraph = ({ 
  width = 800, 
  height = 400, 
  onMultiplierChange,
  onGameEnd 
}: AnimatedGraphProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentMultiplier, setCurrentMultiplier] = useState(1.0);
  
  // Generate random peak points for continuous non-repeating animation
  const generateRandomPeaks = () => {
    const peaks = [];
    for (let i = 0; i < 50; i++) {
      const isCrash = Math.random() < 0.3; // 30% chance of crash
      const multiplier = isCrash 
        ? Math.random() * 0.9 + 0.1 // 0.1x to 1.0x for crashes
        : Math.random() * 9 + 1.1; // 1.1x to 10x for gains
      const duration = isCrash 
        ? Math.random() * 1000 + 500 // 500-1500ms for crashes
        : Math.random() * 3000 + 1500; // 1500-4500ms for gains
      peaks.push({ multiplier, duration });
    }
    return peaks;
  };

  const [peakPoints] = useState(generateRandomPeaks());
  
  const [currentPeakIndex, setCurrentPeakIndex] = useState(0);
  const [animationStartTime, setAnimationStartTime] = useState(0);
  const [points, setPoints] = useState<Point[]>([]);

  const drawGrid = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.3;

    // Horizontal lines
    for (let i = 0; i <= 10; i++) {
      const y = (height / 10) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Vertical lines
    for (let i = 0; i <= 20; i++) {
      const x = (width / 20) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
  }, [width, height]);

  const drawMultiplierLabels = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '12px monospace';
    
    // Y-axis labels (multipliers)
    for (let i = 0; i <= 10; i++) {
      const multiplier = (10 - i) * 0.5 + 0.5; // 0.5x to 5.5x
      const y = (height / 10) * i;
      ctx.fillText(`${multiplier.toFixed(1)}x`, 5, y - 5);
    }
  }, [height]);

  const calculateY = useCallback((multiplier: number) => {
    // Map multiplier to canvas Y coordinate (higher multiplier = lower Y)
    const maxMultiplier = 6;
    const minMultiplier = 0;
    const normalizedMultiplier = Math.max(minMultiplier, Math.min(maxMultiplier, multiplier));
    return height - ((normalizedMultiplier - minMultiplier) / (maxMultiplier - minMultiplier)) * height;
  }, [height]);

  const easeInOutCubic = (t: number): number => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  const animate = useCallback((timestamp: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (animationStartTime === 0) {
      setAnimationStartTime(timestamp);
    }

    const elapsed = timestamp - animationStartTime;
    const currentPeak = peakPoints[currentPeakIndex];
    const progress = Math.min(elapsed / currentPeak.duration, 1);
    
    // Calculate speed multiplier based on target multiplier
    const speedMultiplier = currentPeak.multiplier > 2 ? 1.5 : currentPeak.multiplier < 1 ? 0.5 : 1;
    const adjustedProgress = easeInOutCubic(progress * speedMultiplier);
    
    // Calculate current multiplier with smooth curve
    const startMultiplier = points.length > 0 ? points[points.length - 1].multiplier : 1.0;
    const targetMultiplier = currentPeak.multiplier;
    const currentMult = startMultiplier + (targetMultiplier - startMultiplier) * adjustedProgress;
    
    setCurrentMultiplier(currentMult);
    onMultiplierChange?.(currentMult);

    // Clear canvas
    ctx.fillStyle = '#1F2937';
    ctx.fillRect(0, 0, width, height);

    // Draw grid and labels
    drawGrid(ctx);
    drawMultiplierLabels(ctx);

    // Add new point
    const newPoint: Point = {
      x: Math.min(width - 50, (points.length + progress * 50) * 2),
      y: calculateY(currentMult),
      multiplier: currentMult
    };

    const currentPoints = [...points, newPoint];

    // Draw graph line
    if (currentPoints.length > 1) {
      // Create gradient - green for rising, red for falling
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      const isRising = currentMult > startMultiplier;
      if (isRising) {
        gradient.addColorStop(0, '#10B981'); // Green
        gradient.addColorStop(1, 'rgba(16, 185, 129, 0.2)');
      } else {
        gradient.addColorStop(0, '#EF4444'); // Red
        gradient.addColorStop(1, 'rgba(239, 68, 68, 0.2)');
      }

      // Draw filled area under the line
      ctx.beginPath();
      ctx.moveTo(currentPoints[0].x, height);
      currentPoints.forEach((point, index) => {
        if (index === 0) {
          ctx.lineTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.lineTo(currentPoints[currentPoints.length - 1].x, height);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.globalAlpha = 0.3;
      ctx.fill();
      ctx.globalAlpha = 1;

      // Draw the main line with glow effect
      ctx.beginPath();
      ctx.moveTo(currentPoints[0].x, currentPoints[0].y);
      currentPoints.forEach((point, index) => {
        if (index > 0) {
          ctx.lineTo(point.x, point.y);
        }
      });
      
      // Glow effect
      ctx.strokeStyle = isRising ? '#10B981' : '#EF4444'; // Green for rising, red for falling
      ctx.lineWidth = 8;
      ctx.globalAlpha = 0.3;
      ctx.stroke();
      
      // Main line
      ctx.lineWidth = 3;
      ctx.globalAlpha = 1;
      ctx.stroke();
    }

    // Draw current multiplier
    ctx.fillStyle = currentMult > 1.5 ? '#10B981' : currentMult < 1 ? '#EF4444' : '#F59E0B';
    ctx.font = 'bold 24px monospace';
    ctx.fillText(`${currentMult.toFixed(3)}x`, width - 150, 40);

    // Check if we've reached the target
    if (progress >= 1) {
      setPoints(currentPoints);
      
      // Check if this is a crash (multiplier < 1)
      if (currentPeak.multiplier < 1) {
        setIsAnimating(false);
        onGameEnd?.(currentMult);
        return;
      }
      
      // Move to next peak
      const nextIndex = (currentPeakIndex + 1) % peakPoints.length;
      setCurrentPeakIndex(nextIndex);
      setAnimationStartTime(0);
    }

    if (isAnimating) {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [
    animationStartTime, 
    currentPeakIndex, 
    points, 
    peakPoints, 
    calculateY, 
    drawGrid, 
    drawMultiplierLabels, 
    width, 
    height, 
    isAnimating,
    onMultiplierChange,
    onGameEnd
  ]);

  const startAnimation = () => {
    setIsAnimating(true);
    setAnimationStartTime(0);
    setPoints([{ x: 0, y: calculateY(1.0), multiplier: 1.0 }]);
    setCurrentMultiplier(1.0);
    setCurrentPeakIndex(0);
  };

  const stopAnimation = () => {
    setIsAnimating(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  useEffect(() => {
    if (isAnimating) {
      animationRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isAnimating, animate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Initial draw
    ctx.fillStyle = '#1F2937';
    ctx.fillRect(0, 0, width, height);
    drawGrid(ctx);
    drawMultiplierLabels(ctx);
  }, [width, height, drawGrid, drawMultiplierLabels]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        className="border border-border rounded-lg bg-graph-background"
        style={{ width, height }}
      />
      
      <div className="absolute top-4 left-4 space-x-2">
        <button
          onClick={startAnimation}
          disabled={isAnimating}
          className="px-4 py-2 bg-success text-success-foreground rounded-md font-semibold disabled:opacity-50"
        >
          Start Game
        </button>
        <button
          onClick={stopAnimation}
          disabled={!isAnimating}
          className="px-4 py-2 bg-danger text-danger-foreground rounded-md font-semibold disabled:opacity-50"
        >
          Stop
        </button>
      </div>

      {/* Current multiplier display */}
      <div className="absolute top-4 right-4 bg-card border border-border rounded-lg p-4">
        <div className="text-sm text-muted-foreground">Current Multiplier</div>
        <div className={`text-2xl font-bold ${
          currentMultiplier > 1.5 ? 'text-success' : 
          currentMultiplier < 1 ? 'text-danger' : 
          'text-warning'
        }`}>
          {currentMultiplier.toFixed(3)}x
        </div>
      </div>
    </div>
  );
};