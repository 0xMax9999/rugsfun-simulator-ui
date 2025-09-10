import { useEffect, useRef, useState, useCallback } from 'react';

interface CandlestickData {
  x: number;
  open: number;
  high: number;
  low: number;
  close: number;
  isGreen: boolean;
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
  const [currentMultiplier, setCurrentMultiplier] = useState(0.6396);
  const [candlesticks, setCandlesticks] = useState<CandlestickData[]>([]);
  const [currentCandleIndex, setCurrentCandleIndex] = useState(0);
  
  // Generate candlestick data similar to the reference image
  const generateCandlestickData = () => {
    const data: CandlestickData[] = [];
    let lastClose = 1.0;
    
    for (let i = 0; i < 20; i++) {
      const volatility = 0.1 + Math.random() * 0.3; // 10-40% volatility
      const trend = Math.random() > 0.5 ? 1 : -1;
      
      const open = lastClose;
      const change = (Math.random() * volatility * trend);
      const close = Math.max(0.1, open + change);
      
      const high = Math.max(open, close) + Math.random() * 0.1;
      const low = Math.min(open, close) - Math.random() * 0.1;
      
      const isGreen = close > open;
      
      data.push({
        x: i * 30 + 50, // 30px spacing between candles
        open,
        high,
        low,
        close,
        isGreen
      });
      
      lastClose = close;
    }
    return data;
  };

  const [candleData] = useState(generateCandlestickData());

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
    
    // Y-axis labels (multipliers) - adjusted range for the reference
    const labels = ['2x', '1.5x', '1x', '0.5x'];
    for (let i = 0; i < labels.length; i++) {
      const y = (height / (labels.length - 1)) * i + 20;
      ctx.fillText(labels[i], 5, y);
    }
  }, [height]);

  const calculateY = useCallback((multiplier: number) => {
    // Map multiplier to canvas Y coordinate (higher multiplier = lower Y)
    const maxMultiplier = 2.2;
    const minMultiplier = 0.4;
    const normalizedMultiplier = Math.max(minMultiplier, Math.min(maxMultiplier, multiplier));
    return height - ((normalizedMultiplier - minMultiplier) / (maxMultiplier - minMultiplier)) * (height - 40) - 20;
  }, [height]);

  const drawCandlestick = useCallback((ctx: CanvasRenderingContext2D, candle: CandlestickData, index: number) => {
    const { x, open, high, low, close, isGreen } = candle;
    const candleWidth = 20;
    
    const openY = calculateY(open);
    const closeY = calculateY(close);
    const highY = calculateY(high);
    const lowY = calculateY(low);
    
    const color = isGreen ? '#22C55E' : '#EF4444'; // Green or Red
    
    // Draw the wick (high-low line)
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, highY);
    ctx.lineTo(x, lowY);
    ctx.stroke();
    
    // Draw the body (open-close rectangle)
    ctx.fillStyle = color;
    const bodyTop = Math.min(openY, closeY);
    const bodyHeight = Math.abs(closeY - openY);
    ctx.fillRect(x - candleWidth/2, bodyTop, candleWidth, bodyHeight);
  }, [calculateY]);

  const drawHorizontalLine = useCallback((ctx: CanvasRenderingContext2D, multiplier: number) => {
    const y = calculateY(multiplier);
    ctx.strokeStyle = '#6B7280';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]); // Dotted line
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
    ctx.setLineDash([]); // Reset line dash
    
    // Draw the multiplier value on the right
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '14px monospace';
    ctx.fillText(`${multiplier.toFixed(4)}x`, width - 80, y - 5);
  }, [calculateY, width]);

  const easeInOutCubic = (t: number): number => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  const animate = useCallback((timestamp: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#1F2937';
    ctx.fillRect(0, 0, width, height);

    // Draw grid and labels
    drawGrid(ctx);
    drawMultiplierLabels(ctx);

    // Draw candlesticks up to current index
    const visibleCandles = candleData.slice(0, currentCandleIndex + 1);
    visibleCandles.forEach((candle, index) => {
      drawCandlestick(ctx, candle, index);
    });

    // Draw horizontal reference line at 0.6396x
    drawHorizontalLine(ctx, 0.6396);

    // Animate to next candlestick
    if (currentCandleIndex < candleData.length - 1) {
      setTimeout(() => {
        setCurrentCandleIndex(prev => prev + 1);
      }, 800); // Show new candle every 800ms
    }

    if (isAnimating && currentCandleIndex < candleData.length - 1) {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [
    candleData,
    currentCandleIndex,
    drawGrid,
    drawMultiplierLabels,
    drawCandlestick,
    drawHorizontalLine,
    width,
    height,
    isAnimating
  ]);

  const startAnimation = () => {
    setIsAnimating(true);
    setCurrentCandleIndex(0);
    setCandlesticks([]);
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