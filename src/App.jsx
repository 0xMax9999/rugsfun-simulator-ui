import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import "./App.css";
import createBlockies from "ethereum-blockies-base64";
import solanaLogo from "./assets/solanaLogoMark.svg"; // Import Solana logo
import rugsLogo from "./assets/rugslogo.svg"; // Import Rugs logo

// Mock data for chart and players
const initialMockChartData = [];  // Changed to empty array to prevent candles showing on load

// Mock token data for trade markers
const mockTokens = [
  { symbol: "SOL", logo: solanaLogo },
  { symbol: "FREE", logo: rugsLogo },
];

// Mock sol addresses for generating blockies
const walletAddresses = [
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP",
  "2efMSbWB2VBTNyfLRhmg2oeiNxztkuwcE8g691zQ5gWP"
];

// Cache for blockie images to avoid regenerating them
const blockieCache = new Map();

// Memoized blockie generator
const getBlockieImage = (address) => {
  if (!blockieCache.has(address)) {
    blockieCache.set(address, createBlockies(address));
  }
  return blockieCache.get(address);
};

// Initial player data structure - will be converted to dynamic state
const initialPlayerData = [
  { name: "anon", address: walletAddresses[0], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "corksuccer", address: walletAddresses[1], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "anon", address: walletAddresses[2], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "kub", address: walletAddresses[3], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Krisi18", address: walletAddresses[4], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Gorillarug", address: walletAddresses[5], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Gob", address: walletAddresses[6], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Oreoz", address: walletAddresses[7], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Romms", address: walletAddresses[8], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Gob", address: walletAddresses[9], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  // New mock players
  { name: "Frodo", address: walletAddresses[10], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Samwise", address: walletAddresses[11], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Gandalf", address: walletAddresses[12], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Legolas", address: walletAddresses[13], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Aragorn", address: walletAddresses[14], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Boromir", address: walletAddresses[15], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Gimli", address: walletAddresses[16], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Sauron", address: walletAddresses[17], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Saruman", address: walletAddresses[18], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
  { name: "Gollum", address: walletAddresses[19], baseAmount: 0.1 + Math.random() * 0.9, currentPercent: 0, tokenType: Math.random() > 0.5 ? 'solana' : 'rugs' },
];


// Helper function to format percentage with proper truncation
const formatPercentage = (percent) => {
  if (percent === 0) return "0.0%";
  
  const absPercent = Math.abs(percent);
  let truncated;
  
  if (absPercent >= 1000) {
    // For 1000%+ show as 1000% (4 digits)
    truncated = Math.floor(absPercent);
  } else if (absPercent >= 100) {
    // For 100-999.x% show as 100.8% (4 digits)
    truncated = Math.floor(absPercent * 10) / 10;
  } else if (absPercent >= 10) {
    // For 10-99.xx% show as 10.78% (4 digits)
    truncated = Math.floor(absPercent * 100) / 100;
  } else {
    // For 0-9.xxx% show as 9.123% (4 digits)
    truncated = Math.floor(absPercent * 1000) / 1000;
  }
  
  const sign = percent >= 0 ? "+" : "-";
  return `${sign}${truncated}%`;
};

// Helper function to generate fluctuating percentage for a player based on chart movement
const generateFluctuatingPercent = (currentPercent, chartMultiplier, baseVariation = 0.1) => {
  // Calculate the chart's movement from 1.0x baseline
  const chartMovement = (chartMultiplier - 1.0) * 100; // Convert to percentage
  
  // Add some individual player variation (±10% by default)
  const playerVariation = (Math.random() - 0.5) * 2 * baseVariation * 100; // ±10%
  
  // Calculate target percentage based on chart movement + player variation
  const targetPercent = chartMovement + playerVariation;
  
  // Smooth transition towards target (prevents jarring jumps)
  const smoothingFactor = 0.15; // How quickly to move towards target
  const newPercent = currentPercent + (targetPercent - currentPercent) * smoothingFactor;
  
  // Add small random fluctuation for realism
  const randomFluctuation = (Math.random() - 0.5) * 2; // ±1%
  
  return newPercent + randomFluctuation;
};

const CHART_HEIGHT = 400;
const CHART_WIDTH = 800;
const CANDLE_WIDTH = 20;
const CANDLE_GAP = 6; // Back to 6 pixels
const MIN_VALUE = 0.3; // Minimum fixed value
const ABSOLUTE_MAX_VALUE = 50.0; // Theoretical maximum for calculations
const LEADERBOARD_WIDTH = 420; // Reverted to original

// Brighter, more contrasted grid line colors (top to bottom)
const gridLineColors = [
  "#FFFFFF", // white (top)
  "#FFFFFF", // white
  "#FFFFFF", // white
  "#FFFFFF", // white (center)
  "#FFFFFF", // white
  "#FFFFFF", // white
  "#FFFFFF"  // white (bottom)
];

// Add a ref to store the last used grid step
let lastGridStep = 1;

// Helper function to reset grid system
function resetGridSystem() {
  lastGridStep = 1;
}

// Dynamic grid line generation based on the current visible range
function generateGridLines(maxValue) {
  const min = MIN_VALUE;
  const possibleSteps = [0.5, 1, 2, 5, 10, 20, 50, 100];
  let step = lastGridStep;

  // Calculate range and be more dynamic with line count
  const range = maxValue - min;
  
  // More dynamic line count based on range
  const maxAllowedLines = range > 20 ? 6 : (range > 10 ? 5 : 4);
  const minAllowedLines = 3;
  
  // Find the best step with stronger hysteresis
  let bestStep = step;
  let bestCount = 1000;
  
  for (let i = 0; i < possibleSteps.length; i++) {
    const s = possibleSteps[i];
    // Fixed start calculation to allow grid lines below 1x
    const start = Math.ceil(min / s) * s;
    const end = Math.floor(maxValue / s) * s;
    const count = Math.floor((end - start) / s) + 1;
    
    if (count >= minAllowedLines && count <= maxAllowedLines) {
      // Strong preference to keep current step (hysteresis)
      if (s === step) {
        bestStep = s;
        bestCount = count;
        break;
      }
      
      // Only switch if current step is clearly problematic
      const currentStepStart = Math.ceil(min / step) * step;
      const currentStepCount = Math.floor((Math.floor(maxValue / step) * step - currentStepStart) / step) + 1;
      if (currentStepCount > maxAllowedLines + 1 || currentStepCount < minAllowedLines) {
        if (Math.abs(count - (maxAllowedLines + minAllowedLines) / 2) < Math.abs(bestCount - (maxAllowedLines + minAllowedLines) / 2)) {
          bestStep = s;
          bestCount = count;
        }
      }
    }
  }
  
  step = bestStep;
  lastGridStep = step;

  // Use the corrected start calculation
  const start = Math.ceil(min / step) * step;
  const end = Math.floor(maxValue / step) * step;
  const multipliers = [];
  
  // Generate grid lines with dynamic limit
  for (let v = start; v <= end + 0.0001; v += step) {
    if (multipliers.length >= maxAllowedLines) break;
    multipliers.push(Number(v.toFixed(4)));
  }

  // Always include 1.0x if it's in range and we have space
  if (1.0 >= start && 1.0 <= end && !multipliers.includes(1.0) && multipliers.length < maxAllowedLines) {
    multipliers.push(1.0);
    multipliers.sort((a, b) => a - b);
  }

  return multipliers;
}

// Memoized components for better performance
const Logo = React.memo(() => {
  return (
    <div className="logo-container">
      <h1 className="logo-text">RUGS.FUN</h1>
      <span className="beta-tag">BETA</span>
    </div>
  );
});

// Canvas-based chart component
const CanvasChart = React.memo(({ 
  chartData, 
  currentMultiplier, 
  displayMultiplier, 
  animatedPrice, 
  animatedHigh, 
  animatedLow, 
  gameState, 
  isTestRunning, 
  isRugged, 
  gridLineMultipliers, 
  norm, 
  activeTradesMap, 
  windowWidth, 
  chartContainerRef 
}) => {
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const dashOffsetRef = useRef(0);

  // Animation for dashed line
  useEffect(() => {
    const animateDash = () => {
      dashOffsetRef.current += 0.5;
      if (dashOffsetRef.current >= 8) {
        dashOffsetRef.current = 0;
      }
      animationFrameRef.current = requestAnimationFrame(animateDash);
    };
    
    if (isTestRunning && gameState !== 'presale') {
      animationFrameRef.current = requestAnimationFrame(animateDash);
    }
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isTestRunning, gameState]);

  // Main draw function
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    // Set canvas size to match display size
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    
    // Clear canvas
    ctx.clearRect(0, 0, rect.width, rect.height);
    
    // Polyfill for roundRect if not available
    if (!ctx.roundRect) {
      ctx.roundRect = function(x, y, width, height, radius) {
        this.beginPath();
        this.moveTo(x + radius, y);
        this.lineTo(x + width - radius, y);
        this.quadraticCurveTo(x + width, y, x + width, y + radius);
        this.lineTo(x + width, y + height - radius);
        this.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        this.lineTo(x + radius, y + height);
        this.quadraticCurveTo(x, y + height, x, y + height - radius);
        this.lineTo(x, y + radius);
        this.quadraticCurveTo(x, y, x + radius, y);
        this.closePath();
      };
    }
    
    // Draw grid lines with enhanced styling
    gridLineMultipliers.forEach((multiplier, i) => {
      const y = norm(multiplier);
      ctx.strokeStyle = gridLineColors[i % gridLineColors.length];
      ctx.lineWidth = 0.5;
      ctx.setLineDash([]);
      ctx.globalAlpha = 0.5;
      
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
      ctx.stroke();
      
      // Draw grid labels with enhanced styling
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 14px Inter, Arial, sans-serif';
      ctx.globalAlpha = 1;
      ctx.textAlign = 'start';
      ctx.fillText(`${multiplier.toFixed(1)}x`, 10, y - 8);
    });
    
    // Draw multiplier line at 1.0x
    if (isTestRunning) {
      const multiplierY = norm(1.0);
      const gradient = ctx.createLinearGradient(0, multiplierY, rect.width, multiplierY);
      gradient.addColorStop(0, '#000000');
      gradient.addColorStop(0.5, '#263BF0');
      gradient.addColorStop(1, '#F01100');
      
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      
      ctx.beginPath();
      ctx.moveTo(0, multiplierY);
      ctx.lineTo(rect.width, multiplierY);
      ctx.stroke();
    }
    
    // Draw candles
    if (chartData.length > 0 && (isTestRunning || isRugged)) {
      const isMobile = windowWidth <= 640;
      const isSmall = windowWidth <= 900 && windowWidth > 640;
      
      const containerWidth = chartContainerRef.current 
        ? chartContainerRef.current.clientWidth 
        : CHART_WIDTH;
      
      const leaderboardWidth = isMobile ? 160 : (isSmall ? 240 : 320);
      const rightMargin = containerWidth * 0.25 + leaderboardWidth * 0.1;
      
      const candleWidthRatio = windowWidth <= 640 ? 0.6 : 1;
      const responsiveCandleWidth = Math.max(
        4, 
        Math.min(CANDLE_WIDTH * candleWidthRatio, ((containerWidth - rightMargin) / 15) * 0.8)
      );
      
      const gap = Math.max(4, Math.min(CANDLE_GAP, containerWidth / 200));
      const availableWidth = containerWidth - rightMargin;
      const SAFE_MARGIN = containerWidth * 0.09;
      const latestCandleX = availableWidth - SAFE_MARGIN;
      
      chartData.forEach((candle, i) => {
        if (gameState === 'presale') return;
        
        const isLatestCandle = i === chartData.length - 1;
        const isRugCandle = candle.isRugCandle || (gameState === 'rugged' && isLatestCandle);
        
        const distanceFromEnd = chartData.length - 1 - i;
        const x = latestCandleX - (distanceFromEnd * (responsiveCandleWidth + gap));
        
        if (x > containerWidth) return;
        
        // Use animated values for latest candle
        let candleClose = candle.close;
        let candleHigh = candle.high;
        let candleLow = candle.low;
        
        if (isLatestCandle && gameState === 'active') {
          if (animatedPrice !== null) {
            candleClose = animatedPrice;
            if (animatedHigh !== null) candleHigh = animatedHigh;
            if (animatedLow !== null) candleLow = animatedLow;
          }
        }
        
        const up = candleClose >= candle.open;
        
        // Draw wick
        ctx.strokeStyle = isRugCandle ? "#ff0000" : (up ? "#00ff00" : "#ff0000");
        ctx.lineWidth = isRugCandle ? (isMobile ? 4 : 5) : (isMobile ? 2 : 3);
        ctx.lineCap = 'round';
        ctx.globalAlpha = 1;
        
        if (isRugCandle) {
          ctx.shadowColor = '#ff0000';
          ctx.shadowBlur = 4;
        } else {
          ctx.shadowColor = 'rgba(0,0,0,0.3)';
          ctx.shadowBlur = 2;
        }
        
        ctx.beginPath();
        ctx.moveTo(x + responsiveCandleWidth / 2, norm(candleHigh));
        ctx.lineTo(x + responsiveCandleWidth / 2, norm(candleLow));
        ctx.stroke();
        
        // Draw candle body
        const bodyTop = norm(Math.max(candle.open, candleClose));
        const bodyBottom = norm(Math.min(candle.open, candleClose));
        const bodyHeight = Math.max(bodyBottom - bodyTop, 2);
        
        // Create gradient for candle body
        const candleGradient = ctx.createLinearGradient(0, bodyTop, 0, bodyBottom);
        if (isRugCandle) {
          candleGradient.addColorStop(0, '#ff8844');
          candleGradient.addColorStop(0.3, '#ff4422');
          candleGradient.addColorStop(0.5, '#ff0000');
          candleGradient.addColorStop(0.7, '#ee0000');
          candleGradient.addColorStop(1, '#cc0000');
        } else if (up) {
          candleGradient.addColorStop(0, '#22ff22');
          candleGradient.addColorStop(0.25, '#00ff00');
          candleGradient.addColorStop(0.5, '#00ee00');
          candleGradient.addColorStop(0.75, '#00dd00');
          candleGradient.addColorStop(1, '#00cc00');
        } else {
          candleGradient.addColorStop(0, '#ff2222');
          candleGradient.addColorStop(0.25, '#ff0000');
          candleGradient.addColorStop(0.5, '#ee0000');
          candleGradient.addColorStop(0.75, '#dd0000');
          candleGradient.addColorStop(1, '#cc0000');
        }
        
        ctx.fillStyle = candleGradient;
        ctx.strokeStyle = isRugCandle ? "#ff0000" : (up ? "#00ff00" : "#ff0000");
        ctx.lineWidth = isMobile ? 1.5 : 2;
        ctx.shadowBlur = 0;
        
        // Draw rounded rectangle for candle body
        const radius = responsiveCandleWidth * 0.15;
        ctx.beginPath();
        ctx.roundRect(x, bodyTop, responsiveCandleWidth, bodyHeight, radius);
        ctx.fill();
        ctx.stroke();
      });
    }
    
    // Draw current price indicator line with enhanced styling
    if (chartData.length > 0 && isTestRunning && gameState !== 'presale') {
      const currentPrice = gameState === 'active' && animatedPrice !== null ? animatedPrice : displayMultiplier;
      const y = norm(currentPrice);
      
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = dashOffsetRef.current;
      ctx.globalAlpha = 1;
      ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
      ctx.shadowBlur = 4;
      
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
      ctx.stroke();
      
      // Draw multiplier text with enhanced styling
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `${windowWidth <= 640 ? 18 : windowWidth <= 900 ? 22 : 28}px Inter, Arial, sans-serif`;
      ctx.fontWeight = '700';
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 10;
      ctx.textAlign = 'end';
      ctx.fillText(`${currentPrice.toFixed(4)}X`, rect.width * 0.97, y - 15);
    }
    
    // Draw trade markers
    if (isTestRunning && gameState === 'active') {
      Object.values(activeTradesMap).forEach(trade => {
        // Find corresponding candle
        let targetCandle = null;
        let targetCandlePosition = -1;
        
        for (let i = 0; i < chartData.length; i++) {
          if (chartData[i].absoluteIndex === trade.absoluteCandleIndex) {
            targetCandle = chartData[i];
            targetCandlePosition = i;
            break;
          }
        }
        
        if (!targetCandle) return;
        
        const isMobile = windowWidth <= 640;
        const isSmall = windowWidth <= 900 && windowWidth > 640;
        const containerWidth = chartContainerRef.current 
          ? chartContainerRef.current.clientWidth 
          : CHART_WIDTH;
        const leaderboardWidth = isMobile ? 160 : (isSmall ? 240 : 320);
        const rightMargin = containerWidth * 0.25 + leaderboardWidth * 0.1;
        const candleWidthRatio = windowWidth <= 640 ? 0.6 : 1;
        const responsiveCandleWidth = Math.max(
          4, 
          Math.min(CANDLE_WIDTH * candleWidthRatio, ((containerWidth - rightMargin) / 15) * 0.8)
        );
        const gap = Math.max(4, Math.min(CANDLE_GAP, containerWidth / 200));
        const availableWidth = containerWidth - rightMargin;
        const SAFE_MARGIN = containerWidth * 0.09;
        const latestCandleX = availableWidth - SAFE_MARGIN;
        
        const distanceFromLatest = chartData.length - 1 - targetCandlePosition;
        const targetCandleX = latestCandleX - (distanceFromLatest * (responsiveCandleWidth + gap));
        
        const boxWidth = 95;
        const boxHeight = 36;
        const x = targetCandleX - 100;
        const y = norm(trade.price);
        const candleX = targetCandleX + responsiveCandleWidth/2;
        
        const color = trade.type === 'buy' ? '#00FF00' : '#ff0000';
        
        // Draw trade marker
        ctx.globalAlpha = trade.opacity;
        
        // Background box
        ctx.fillStyle = 'rgba(23, 23, 35, 0.94)';
        ctx.beginPath();
        ctx.roundRect(x, y - boxHeight/2, boxWidth, boxHeight, 4);
        ctx.fill();
        
        // Draw corners with glow effect
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.shadowColor = color;
        ctx.shadowBlur = 5;
        
        const cornerLength = 15;
        
        // Top-left corner
        ctx.beginPath();
        ctx.moveTo(x, y - boxHeight/2 + cornerLength);
        ctx.lineTo(x, y - boxHeight/2);
        ctx.lineTo(x + cornerLength, y - boxHeight/2);
        ctx.stroke();
        
        // Top-right corner
        ctx.beginPath();
        ctx.moveTo(x + boxWidth - cornerLength, y - boxHeight/2);
        ctx.lineTo(x + boxWidth, y - boxHeight/2);
        ctx.lineTo(x + boxWidth, y - boxHeight/2 + cornerLength);
        ctx.stroke();
        
        // Bottom-right corner
        ctx.beginPath();
        ctx.moveTo(x + boxWidth, y + boxHeight/2 - cornerLength);
        ctx.lineTo(x + boxWidth, y + boxHeight/2);
        ctx.lineTo(x + boxWidth - cornerLength, y + boxHeight/2);
        ctx.stroke();
        
        // Bottom-left corner
        ctx.beginPath();
        ctx.moveTo(x, y + boxHeight/2 - cornerLength);
        ctx.lineTo(x, y + boxHeight/2);
        ctx.lineTo(x + cornerLength, y + boxHeight/2);
        ctx.stroke();
        
        // Connector line
        ctx.setLineDash([1, 2]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x + boxWidth, y);
        ctx.lineTo(candleX, y);
        ctx.stroke();
        
        // Dot at candle
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(candleX, y, 2, 0, 2 * Math.PI);
        ctx.fill();
        
        // Reset styles
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
        
        // Draw text
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '10px monospace';
        ctx.textAlign = 'start';
        const username = trade.username.length >= 8 ? trade.username.substring(0, 6) + '..' : trade.username;
        ctx.fillText(username, x + 8 + 14 + 6, y - 5);
        
        ctx.fillStyle = color;
        ctx.font = 'bold 10px monospace';
        ctx.fillText(`${trade.type.toUpperCase()} ${trade.amount.toFixed(1)}`, x + 8 + 14 + 6, y + 10);
      });
    }
    
    // Draw rugged effect overlay
    if (gameState === 'rugged') {
      // Create a semi-transparent red overlay
      ctx.fillStyle = 'rgba(255, 0, 0, 0.1)';
      ctx.fillRect(0, 0, rect.width, rect.height);
      
      // Draw "RUGGED" text in the center
      ctx.fillStyle = '#FF0000';
      ctx.font = 'bold 48px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(255, 0, 0, 0.8)';
      ctx.shadowBlur = 10;
      ctx.fillText('RUGGED', rect.width / 2, rect.height / 2);
      
      // Draw smaller subtitle
      ctx.font = 'bold 24px Inter, Arial, sans-serif';
      ctx.fillStyle = '#FF4444';
      ctx.shadowBlur = 5;
      ctx.fillText('Game Over', rect.width / 2, rect.height / 2 + 60);
      
      // Reset shadow
      ctx.shadowBlur = 0;
    }
  }, [
    chartData, currentMultiplier, displayMultiplier, animatedPrice, animatedHigh, animatedLow,
    gameState, isTestRunning, isRugged, gridLineMultipliers, norm, activeTradesMap, 
    windowWidth, chartContainerRef
  ]);

  // Redraw when dependencies change
  useEffect(() => {
    draw();
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 1
      }}
    />
  );
});

function GameGraph() {
  const priceIntervalRef = useRef(null);

  const [chartData, setChartData] = useState(initialMockChartData);
  const [currentMultiplier, setCurrentMultiplier] = useState(1.0);
  const [isTestRunning, setIsTestRunning] = useState(false);
  const [visibleMaxValue, setVisibleMaxValue] = useState(2.0);
  const [displayMultiplier, setDisplayMultiplier] = useState(1.0);
  const [currentTick, setCurrentTick] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [containerHeight, setContainerHeight] = useState(400); // Add container height state
  
  // Add dynamic player data state
  const [playersData, setPlayersData] = useState(initialPlayerData);
  
  // Add state for animated player values (rolling numbers)
  const [animatedPlayerValues, setAnimatedPlayerValues] = useState({});
  const playerAnimationRefs = useRef({});
  
  const isDraggingRef = useRef(false);
  const startYRef = useRef(0);
  const startHeightRef = useRef(0);
  
  // Add ref for chart container to avoid DOM queries during render
  const chartContainerRef = useRef(null);
  
  // Add mouse event handlers for dragging
  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    startYRef.current = e.clientY;
    startHeightRef.current = containerHeight;
    document.body.style.cursor = 'ns-resize';
    document.body.style.userSelect = 'none';
  };

  const handleMouseMove = useCallback((e) => {
    if (!isDraggingRef.current) return;
    
    const deltaY = startYRef.current - e.clientY;
    const newHeight = Math.max(200, Math.min(800, startHeightRef.current + deltaY));
    setContainerHeight(newHeight);
  }, []);

  const handleMouseUp = useCallback(() => {
    if (!isDraggingRef.current) return;
    
    isDraggingRef.current = false;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }, []);

  // Add and remove event listeners
  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);
  
  // Simplify animation approach - just track the last price for bounce animation
  const [animatedPrice, setAnimatedPrice] = useState(null);
  const [animatedHigh, setAnimatedHigh] = useState(null);
  const [animatedLow, setAnimatedLow] = useState(null);
  const priceAnimationRef = useRef(null);
  const actualPriceRef = useRef(null);
  
  // Change from single activeTrade to array of active trades
  const [activeTradesMap, setActiveTradesMap] = useState({});
  const [tradeOpacity, setTradeOpacity] = useState(1);
  
  // Add game state management
  const [gameState, setGameState] = useState('inactive'); // 'inactive', 'presale', 'active', 'rugged'
  const [countdownTime, setCountdownTime] = useState(5); // 5 seconds countdown
  
  // Add scaling state to prevent grid line updates during scaling animation
  const [isScaling, setIsScaling] = useState(false);
  const [stableGridLines, setStableGridLines] = useState([]);
  
  // Use refs to maintain references between renders
  const testIntervalRef = useRef(null);
  const animationFrameRef = useRef(null);
  const countdownIntervalRef = useRef(null);
  
  // Add a ref to track the absolute candle index from the start of simulation
  const absoluteCandleIndexRef = useRef(0);
  
  // Add a ref to track when we switch to a new candle for animation reset
  const lastCandleCountRef = useRef(0);
  
  // Add a ref to track the current candle's open price for proper wick reset
  const currentCandleOpenRef = useRef(null);
  
  const previousMultiplierRef = useRef(currentMultiplier);
  const lastTradeTimeRef = useRef(0);
  const fadeTimeoutRef = useRef(null);
  const rugTimerRef = useRef(null);
  const scalingAnimationRef = useRef(null);
  const gridUpdateTimeoutRef = useRef(null);
  
  // Track if game is rugged to prevent any more updates
  const isRugged = gameState === 'rugged';
  
  // Determine responsive flags
  const isMobile = windowWidth <= 640;
  const isSmall = windowWidth > 640 && windowWidth <= 900;

  // Base responsive leaderboard width
  let baseResponsiveLeaderboardWidth;
  if (isMobile) {
    baseResponsiveLeaderboardWidth = 160;
  } else if (isSmall) {
    baseResponsiveLeaderboardWidth = 240;
  } else {
    baseResponsiveLeaderboardWidth = 320;
  }

  // Calculate the desired width (base + 15%)
  const dynamicLeaderboardWidth = baseResponsiveLeaderboardWidth * 0.8625; // Adjusted: base * 1.15 * 0.75
  
  // Use memoization for chart data with game state
  const displayedChartData = useMemo(() => {
    // Always use the direct chart data, no special handling needed
    return chartData;
  }, [chartData]);
  
  // Memoize the trades as well to prevent updates
  const displayedTrades = useMemo(() => {
    // Always use the direct trades data, no special handling needed
    return activeTradesMap;
  }, [activeTradesMap]);
  
  // Optimize window resize listener with throttling
  useEffect(() => {
    let timeoutId;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setWindowWidth(window.innerWidth);
      }, 100); // Throttle resize events
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);
  
  // Generate grid lines based on the current visible range - memoized for performance
  // Use stable grid lines during scaling to prevent flashing
  const gridLineMultipliers = useMemo(() => {
    return isScaling ? stableGridLines : generateGridLines(visibleMaxValue);
  }, [isScaling, stableGridLines, visibleMaxValue]);
  
  // Normalize function for calculating y positions based on visible range - memoized
  const norm = useCallback((v) => {
    // STRENGTHENED NORMALIZATION with multiple safeguards
    
    // For rugged state, ensure we can see values down to zero
    if (gameState === 'rugged') {
      const ruggedMin = 0;
      const range = visibleMaxValue - ruggedMin;
      // Much stronger minimum range enforcement for rugged state
      if (range < 1.0) {
        // Force reasonable positioning when range is too small
        const safeRange = Math.max(range, 1.0);
        const safeMaxValue = ruggedMin + safeRange;
        return CHART_HEIGHT - (((v - ruggedMin) / safeRange) * (CHART_HEIGHT - 40) + 20);
      }
      return CHART_HEIGHT - (((v - ruggedMin) / range) * (CHART_HEIGHT - 40) + 20);
    }
    
    // Normal case - simplified normalization
    const range = visibleMaxValue - MIN_VALUE;
    const CRITICAL_MIN_RANGE = 1.0; // Reduced to allow natural scaling in 1-5x range
    
    // Only use emergency fallback for truly problematic ranges
    if (range < CRITICAL_MIN_RANGE) {
      console.warn(`Chart condensing detected! Range: ${range}, using fallback positioning`);
      // Use a minimal safe range 
      const safeRange = CRITICAL_MIN_RANGE;
      const safeMaxValue = MIN_VALUE + safeRange;
      const normalizedValue = Math.max(MIN_VALUE, Math.min(v, safeMaxValue));
      return CHART_HEIGHT - (((normalizedValue - MIN_VALUE) / safeRange) * (CHART_HEIGHT - 40) + 20);
    }
    
    // Normal case with validated range
    const clampedValue = Math.max(MIN_VALUE, Math.min(v, visibleMaxValue));
    return CHART_HEIGHT - (((clampedValue - MIN_VALUE) / range) * (CHART_HEIGHT - 40) + 20);
  }, [gameState, visibleMaxValue]);
  
  // Get the last (most recent) candle's value
  // Always default to 1.0 if no candles are available to match production
  const lastCandleValue = chartData.length > 0 ? chartData[chartData.length - 1].close : 1.0;
  
  // Function to generate a new price point with smoother but still dramatic movements
  const generateNextPrice = (currentPrice) => {
    // Base movement - more dramatic now
    const randomFactor = Math.random() * 0.15 - 0.075; // Between -0.075 and 0.075
    
    // For smoother transitions with more frequent updates, scale the jumps appropriately
    const bigJumpChance = 0.4; // Reduced chance of big jumps from 60% to 40%
    let trendValue = 0;
    
    if (Math.random() < bigJumpChance) {
      // Big movement - more controlled to prevent extreme outliers
      const direction = Math.random() < 0.5 ? 1 : -1; // Equal chance up or down
      const magnitude = Math.random() * 0.2 + 0.1; // 10% to 30% jump (reduced from 15% to 45%)
      trendValue = direction * magnitude;
    } else {
      // Normal movement (still quite large)
      trendValue = Math.random() < 0.5 ? 0.08 : -0.06; // More balanced movements
    }
    
    // Calculate new price with more controlled movement
    let newPrice = currentPrice * (1 + randomFactor + trendValue);
    
    // More aggressive bounds checking
    // Keep values in a more reasonable range for visualization
    const maxAllowedMultiplier = Math.max(visibleMaxValue * 0.8, 100.0); // Cap at current view * 0.8 or 100x
    newPrice = Math.max(MIN_VALUE + 0.1, Math.min(maxAllowedMultiplier, newPrice));
    
    return parseFloat(newPrice.toFixed(4));
  };
  
  // Function to generate a new trade marker - optimized with useCallback
  const generateTrade = useCallback((candleIndex, price) => {
    // Randomly select a player and token
    const playerIndex = Math.floor(Math.random() * playersData.length);
    const player = playersData[playerIndex];
    const tokenIndex = Math.floor(Math.random() * mockTokens.length);
    const token = mockTokens[tokenIndex];
    
    // Decide if it's a buy or sell
    const type = Math.random() > 0.5 ? 'buy' : 'sell';
    
    // Generate random amount (between 0.1 and 2.0)
    const amount = 0.1 + Math.random() * 1.9;
    
    // Create a unique ID using timestamp and random number
    const uniqueId = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    return {
      id: uniqueId,
      candleIndex,             // Store relative candle index in current chart data
      absoluteCandleIndex: absoluteCandleIndexRef.current,  // Store absolute candle index
      price,                   // Store the actual price (for vertical positioning)
      username: player.name,
      address: player.address,
      token,
      type,
      amount,
      timestamp: Date.now(),
      opacity: 1,              // Start fully visible
    };
  }, [playersData]);
  
  // Function to add a new trade
  const addNewTrade = (trade) => {
    setActiveTradesMap(prev => ({
      ...prev,
      [trade.id]: trade
    }));
    
    // Start fade out after 2.5 seconds
    setTimeout(() => {
      const fadeOutInterval = setInterval(() => {
        setActiveTradesMap(prev => {
          const currentTrade = prev[trade.id];
          if (!currentTrade) {
            clearInterval(fadeOutInterval);
            return prev;
          }
          
          // Reduce opacity
          const newOpacity = currentTrade.opacity - 0.03;
          
          if (newOpacity <= 0) {
            // Remove the trade when fully faded
            const newMap = {...prev};
            delete newMap[trade.id];
            clearInterval(fadeOutInterval);
            return newMap;
          }
          
          // Update opacity
          return {
            ...prev,
            [trade.id]: {
              ...currentTrade,
              opacity: newOpacity
            }
          };
        });
      }, 50);
    }, 2500);
  };
  
  // Use effect to handle countdown - using requestAnimationFrame for precise timing
  useEffect(() => {
    if (gameState === 'presale' && countdownTime > 0) {
      let startTime = null;
      let initialCountdown = countdownTime;
      let animationFrameId = null;
      
      const updateCountdown = (timestamp) => {
        if (!startTime) startTime = timestamp;
        
        const elapsedMs = timestamp - startTime;
        const remainingTime = Math.max(0, initialCountdown - (elapsedMs / 1000));
        
        setCountdownTime(remainingTime);
        
        if (remainingTime <= 0.05) {
          // When countdown reaches ~0, change to active state
          setGameState('active');
          return; // Stop animation
        }
        
        animationFrameId = requestAnimationFrame(updateCountdown);
      };
      
      // Start the animation frame loop
      animationFrameId = requestAnimationFrame(updateCountdown);
      
      // Store the animation frame ID in the ref for cleanup
      countdownIntervalRef.current = () => {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }
      };
    }
    
    return () => {
      if (typeof countdownIntervalRef.current === 'function') {
        countdownIntervalRef.current();
      }
    };
  }, [gameState, countdownTime === 5]); // Only trigger when countdownTime is 5 (initial value)
  
  // Handle candle generation when in active state
  useEffect(() => {
    if (gameState === 'active') {
      startCandleGeneration();
    } else if (testIntervalRef.current) {
      clearInterval(testIntervalRef.current);
      testIntervalRef.current = null;
    }
  }, [gameState]);
  
  // Function to start test simulation
  const startTestSimulation = () => {
    setIsTestRunning(true);
    
    // Clear previous chart data
    setChartData([]);
    setActiveTradesMap({});
    
    // Reset values
    setCurrentMultiplier(1.0);
    setVisibleMaxValue(2.0);
    setCurrentTick(0);
    absoluteCandleIndexRef.current = 0;
    
    // Reset animated price values
    setAnimatedPrice(null);
    setAnimatedHigh(null);
    setAnimatedLow(null);
    setDisplayMultiplier(1.0);
    
    // Reset player data to initial state
    setPlayersData(initialPlayerData.map(player => ({
      ...player,
      baseAmount: 0.1 + Math.random() * 0.9, // Randomize base amounts again
      currentPercent: 0
    })));
    
    // Reset grid system
    resetGridSystem();
    
    // Start in presale mode
    setGameState('presale');
    setCountdownTime(5);
  };
  
  // Function to start generating candle data
  const startCandleGeneration = () => {
    if (testIntervalRef.current) return;
    
    // Initialize with starting candle
    const initialCandle = { 
      high: 1.0, 
      low: 1.0, 
      open: 1.0, 
      close: 1.0, 
      timestamp: Date.now(),
      absoluteIndex: absoluteCandleIndexRef.current
    };
    
    setChartData([initialCandle]);
    
    // IMMEDIATELY set the current multiplier to ensure player updates start right away
    setCurrentMultiplier(1.0);
    
    testIntervalRef.current = setInterval(() => {
      setCurrentTick(prevTick => {
        const newTick = prevTick + 1;
        
        
        setChartData(prevData => {
          // Ensure we have data to work with
          if (prevData.length === 0) {
            return [initialCandle];
          }
          
          const lastCandle = prevData[prevData.length - 1];
          const newPrice = generateNextPrice(lastCandle.close);
          
          // Generate trades randomly
          const currentTime = Date.now();
          if (currentTime - lastTradeTimeRef.current >= 2000) {
            if (Math.random() < 0.35) {
              const candleIndex = prevData.length - 1;
              const newTrade = generateTrade(candleIndex, newPrice);
              addNewTrade(newTrade);
              lastTradeTimeRef.current = currentTime;
            }
          }
          
          // Every 5 ticks, create a new candle
          if (newTick % 5 === 0) {
            absoluteCandleIndexRef.current++;
            
            const newCandle = {
              high: Math.max(lastCandle.close, newPrice),
              low: Math.min(lastCandle.close, newPrice),
              open: lastCandle.close,
              close: newPrice,
              timestamp: Date.now(),
              absoluteIndex: absoluteCandleIndexRef.current
            };
            
            const newData = [...prevData, newCandle];
            if (newData.length > 20) {
              return newData.slice(-20);
            }
            return newData;
          } else {
            // Update current candle
            const updatedCandle = {
              ...lastCandle,
              high: Math.max(lastCandle.high, newPrice),
              low: Math.min(lastCandle.low, newPrice),
              close: newPrice
            };
            
            const newData = [...prevData];
            newData[newData.length - 1] = updatedCandle;
            return newData;
          }
        });
        
        // Update multiplier
        setChartData(currentData => {
          if (currentData.length === 0) return currentData;
          const lastCandle = currentData[currentData.length - 1];
          setCurrentMultiplier(lastCandle.close);
          return currentData;
        });
        
        return newTick;
      });
    }, 250);
  };
  
  // Handle rugging the game
  const rugGame = () => {
    // If already rugged, do nothing
    if (gameState === 'rugged') return;
    
    console.log('GAME RUGGED - Creating final crash candle');
    
    // Stop intervals
    if (testIntervalRef.current) {
      clearInterval(testIntervalRef.current);
      testIntervalRef.current = null;
    }
    // FIX: Also clear price simulation interval!
  if (priceIntervalRef.current) {
    clearInterval(priceIntervalRef.current);
    priceIntervalRef.current = null;
  }
    
    // Set all players to large negative percentages (they lost everything)
    setPlayersData(prevPlayers => {
      return prevPlayers.map(player => ({
        ...player,
        currentPercent: -80 - Math.random() * 20 // Between -80% and -100%
      })).sort((a, b) => b.currentPercent - a.currentPercent); // Sort by percentage descending (least negative first)
    });
    
    // Create a final crash candle
    setChartData(prevData => {
      if (prevData.length === 0) return prevData;
      
      const lastCandle = prevData[prevData.length - 1];
      const rugCandle = {
        high: lastCandle.close,
        low: 0, // Change from 0.01 to 0
        open: lastCandle.close,
        close: 0, // Change from 0.01 to 0
        timestamp: Date.now(),
        absoluteIndex: absoluteCandleIndexRef.current + 1,
        isRugCandle: true
      };
      
      return [...prevData, rugCandle];
    });
    
    // Update state to rugged - set currentMultiplier to 0 but DON'T set displayMultiplier
    // This allows the animation to run and show the drop to 0
    setGameState('rugged');
    setCurrentMultiplier(0);
  };
  
  // Function to stop test
  const stopTestSimulation = () => {
    // Clean up intervals
    if (testIntervalRef.current) {
      clearInterval(testIntervalRef.current);
      testIntervalRef.current = null;
    }

    // FIX: Also clear price simulation interval!
  if (priceIntervalRef.current) {
    clearInterval(priceIntervalRef.current);
    priceIntervalRef.current = null;
  }
    
    // Clean up countdown
    if (typeof countdownIntervalRef.current === 'function') {
      countdownIntervalRef.current();
      countdownIntervalRef.current = null;
    }
    
    // Clean up all animation frames
    if (priceAnimationRef.current) {
      cancelAnimationFrame(priceAnimationRef.current);
      priceAnimationRef.current = null;
    }
    
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    
    if (scalingAnimationRef.current) {
      cancelAnimationFrame(scalingAnimationRef.current);
      scalingAnimationRef.current = null;
    }
    
    if (gridUpdateTimeoutRef.current) {
      clearTimeout(gridUpdateTimeoutRef.current);
      gridUpdateTimeoutRef.current = null;
    }
    
    // Reset state
    setIsTestRunning(false);
    setGameState('inactive');
    setCountdownTime(5);
    setChartData([]);
    setActiveTradesMap({});
    
    // Reset view and animation states
    setVisibleMaxValue(2.0);
    setCurrentMultiplier(1.0);
    setDisplayMultiplier(1.0);
    setAnimatedPrice(null);
    setAnimatedHigh(null);
    setAnimatedLow(null);
    setIsScaling(false);
    setStableGridLines([]);
    
    // Reset grid system
    resetGridSystem();
  };
  
  // Function to handle websocket messages (simulated)
  const handleWebSocketMessage = (message) => {
    if (!message) return;
    
    console.log('Received WebSocket message:', message);
    
    // Handle different message types
    if (message.type === 'price') {
      // Price update for active game
      if (gameState === 'active') {
        // Update candle with new price
        setChartData(prevData => {
          if (prevData.length === 0) {
            const newCandle = {
              high: message.price, 
              low: message.price, 
              open: message.price, 
              close: message.price,
              timestamp: Date.now(),
              absoluteIndex: absoluteCandleIndexRef.current
            };
            return [newCandle];
          }
          
          const lastCandle = prevData[prevData.length - 1];
          
          // Update existing candle or create new one based on tick logic
          // In a real implementation, this would follow your backend's candle creation rules
          const updatedCandle = {
            ...lastCandle,
            high: Math.max(lastCandle.high, message.price),
            low: Math.min(lastCandle.low, message.price),
            close: message.price
          };
          
          const newData = [...prevData];
          newData[newData.length - 1] = updatedCandle;
          
          // Update multiplier
          setCurrentMultiplier(message.price);
          
          return newData;
        });
      }
    }
    else if (message.type === 'gameState') {
      // Game state update
      if (message.state === 'presale') {
        console.log('Game entering presale state');
        
        // Clean up any ongoing animations first
        if (scalingAnimationRef.current) {
          cancelAnimationFrame(scalingAnimationRef.current);
          scalingAnimationRef.current = null;
        }
        
        if (gridUpdateTimeoutRef.current) {
          clearTimeout(gridUpdateTimeoutRef.current);
          gridUpdateTimeoutRef.current = null;
        }
        
        if (priceAnimationRef.current) {
          cancelAnimationFrame(priceAnimationRef.current);
          priceAnimationRef.current = null;
        }
        
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
          animationFrameRef.current = null;
        }
        
        setGameState('presale');
        setCountdownTime(message.countdown || 5);
        
        // Clear chart data for new game
        setChartData([]);
        setActiveTradesMap({});
        
        // Reset absolute candle index counter for new game
        absoluteCandleIndexRef.current = 0;
        
        // Reset grid system
        resetGridSystem();
        
        // Reset view scale to initial state
        setVisibleMaxValue(2.0);
        setCurrentMultiplier(1.0);
        setDisplayMultiplier(1.0);
        
        // Reset animated price values
        setAnimatedPrice(null);
        setAnimatedHigh(null);
        setAnimatedLow(null);
        
        // Reset scaling state
        setIsScaling(false);
        setStableGridLines([]);
      } 
      else if (message.state === 'active') {
        console.log('Game now active');
        setGameState('active');
      } 
      else if (message.state === 'rugged') {
        console.log('Game rugged!');
        
        rugGame();
      }
    }
  };
  
  // Test function to simulate websocket messages
  const testGameFlow = () => {
    console.log('Starting test game flow');
    
    // Clear any existing state
    stopTestSimulation();
    setIsTestRunning(true);
    
    // Start with presale state - shorter countdown (3 seconds)
    handleWebSocketMessage({
      type: 'gameState',
      state: 'presale',
      countdown: 3
    });
    
    // Simulate countdown (handled by the countdown useEffect)
    
    // After 4 seconds (reduced from 6), change to active state
    setTimeout(() => {
      handleWebSocketMessage({
        type: 'gameState',
        state: 'active'
      });
      
      // Simulate price updates
      let currentPrice = 1.0;

      // Clear any previous interval before starting a new one
      if (priceIntervalRef.current) {
        clearInterval(priceIntervalRef.current);
        priceIntervalRef.current = null;
      }
    
      priceIntervalRef.current = setInterval(() => {
        // Generate some random price movement
        const change = (Math.random() - 0.4) * 0.1; // Slight upward bias
        currentPrice = Math.max(0.1, currentPrice + change);
        console.log(">>>>>>>>>>>>>>>>>")
        handleWebSocketMessage({
          type: 'price',
          price: currentPrice
        });
      }, 250);
      
      // After 6 seconds (total of 10 seconds), rug the game
      setTimeout(() => {
        if (priceIntervalRef.current) {
          clearInterval(priceIntervalRef.current);
          priceIntervalRef.current = null;
        }
        handleWebSocketMessage({
          type: 'gameState',
          state: 'rugged'
        });
        
        // After 8 seconds (faster restart), start a new presale round
        setTimeout(() => {
          testGameFlow()
          // handleWebSocketMessage({
          //   type: 'gameState',
          //   state: 'presale',
          //   countdown: 3
          // });
        }, 8000);
        
      }, 6000); // Reduced from 8000 to 6000
      
    }, 4000); // Reduced from 6000 to 4000
  };
  
  // Update the visible range when the multiplier changes significantly
  useEffect(() => {
    previousMultiplierRef.current = currentMultiplier;

    if (gameState === 'presale') {
      setVisibleMaxValue(2.0);
      setDisplayMultiplier(1.0);
      return;
    }

    if (gameState === 'rugged') {
      const highestValue = displayedChartData.reduce((max, candle) => Math.max(max, candle.high), 2.0);
      setVisibleMaxValue(Math.max(highestValue * 1.1, 2.0));
      return;
    }

    const highestValueInChartData = chartData.reduce((max, candle) => Math.max(max, candle.high), currentMultiplier);
    const currentCandle = chartData[chartData.length - 1];
    const currentCandleRange = currentCandle ? (currentCandle.high - currentCandle.low) : 0;
    const currentCandleHigh = currentCandle ? currentCandle.high : currentMultiplier;
    
    // More dynamic viewport scaling
    const MIN_TOP_MARGIN_PERCENTAGE = 0.15;
    const MAX_TOP_MARGIN_PERCENTAGE = 0.4; // Increased from previous value
    const MIN_BOTTOM_MARGIN_PERCENTAGE = 0.1;
    
    // Calculate ideal max value with more dynamic margins
    const idealMaxValue = Math.max(
      highestValueInChartData * 1.4,
      currentMultiplier * 1.3,
      currentCandleHigh / (1 - MIN_TOP_MARGIN_PERCENTAGE),
      2.0
    );
    
    // Simplified scaling logic with more dynamic range
    const MINIMUM_RANGE = 1.2; // Reduced minimum range for more flexibility
    const ABSOLUTE_MIN_VISIBLE = 1.5; // Reduced minimum visible value
    
    // Cancel any ongoing animation and grid update timeout
    if (scalingAnimationRef.current) {
      cancelAnimationFrame(scalingAnimationRef.current);
      scalingAnimationRef.current = null;
    }
    if (gridUpdateTimeoutRef.current) {
      clearTimeout(gridUpdateTimeoutRef.current);
      gridUpdateTimeoutRef.current = null;
    }
    
    // Animate both scaling up and down for smoother transitions
    if (Math.abs(idealMaxValue - visibleMaxValue) > 0.05) {
      // Store current grid lines as stable during scaling
      setStableGridLines(generateGridLines(visibleMaxValue));
      setIsScaling(true);
      
      const startValue = visibleMaxValue;
      
      // More dynamic scaling logic
      let finalEndValue = idealMaxValue;
      
      // Allow more aggressive downscaling when price drops
      if (finalEndValue < visibleMaxValue * 0.4 && visibleMaxValue > ABSOLUTE_MIN_VISIBLE) {
        finalEndValue = Math.max(finalEndValue, visibleMaxValue * 0.5);
      }
      
      // Allow more aggressive upscaling when price rises
      if (finalEndValue > visibleMaxValue * 2.5) {
        finalEndValue = Math.min(finalEndValue, visibleMaxValue * 2.0);
      }
      
      // Only enforce minimum range if we're getting dangerously small
      const range = finalEndValue - MIN_VALUE;
      if (range < MINIMUM_RANGE) {
        finalEndValue = MIN_VALUE + MINIMUM_RANGE;
      }
      
      // Absolute minimum only for edge cases
      if (finalEndValue < ABSOLUTE_MIN_VISIBLE) {
        finalEndValue = Math.max(finalEndValue, ABSOLUTE_MIN_VISIBLE);
      }
      
      const startTime = performance.now();
      const duration = 400; // Faster animation
      
      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Use smooth ease-out for all scaling
        const easedProgress = 1 - Math.pow(1 - progress, 2);
        
        const newValue = startValue + (finalEndValue - startValue) * easedProgress;
        
        // Single simple validation during animation
        const animationRange = newValue - MIN_VALUE;
        const safeNewValue = animationRange < MINIMUM_RANGE ? MIN_VALUE + MINIMUM_RANGE : newValue;
        
        setVisibleMaxValue(Math.max(safeNewValue, ABSOLUTE_MIN_VISIBLE));
        
        if (progress < 1) {
          scalingAnimationRef.current = requestAnimationFrame(animate);
        } else {
          scalingAnimationRef.current = null;
          
          // Update grid lines after scaling animation completes
          gridUpdateTimeoutRef.current = setTimeout(() => {
            setIsScaling(false);
            // Grid lines will update on next render cycle
          }, 50); // Increased from 30ms to 50ms for smoother grid line transitions
        }
      };
      scalingAnimationRef.current = requestAnimationFrame(animate);
    }
  }, [currentMultiplier, chartData, gameState, displayedChartData]);

  // Update the active candle animation to only handle the "bounce" effect
  useEffect(() => {
    // Only run in active state
    if (gameState !== 'active' || chartData.length === 0) {
      if (priceAnimationRef.current) {
        cancelAnimationFrame(priceAnimationRef.current);
        priceAnimationRef.current = null;
      }
      return;
    }
    
    // Get the latest price
    const latestCandle = chartData[chartData.length - 1];
    const actualPrice = latestCandle.close;
    const actualHigh = latestCandle.high;
    const actualLow = latestCandle.low;
    
    // Store actual price in ref for animation access
    actualPriceRef.current = {
      close: actualPrice,
      high: actualHigh,
      low: actualLow
    };
    
    // Check if we're working with a new candle and reset animated high/low appropriately
    const currentCandle = chartData[chartData.length - 1];
    if (currentCandle && currentCandleOpenRef.current !== currentCandle.open) {
      // We're working with a new candle - reset animated high/low to the candle's open price
      currentCandleOpenRef.current = currentCandle.open;
      setAnimatedHigh(currentCandle.open);
      setAnimatedLow(currentCandle.open);
    }
    
    // Initialize animated values if needed
    if (animatedPrice === null || animatedHigh === null || animatedLow === null) {
      setAnimatedPrice(actualPrice);
      // For proper candlestick behavior, high and low should start at current price
      setAnimatedHigh(actualPrice);
      setAnimatedLow(actualPrice);
      return;
    }
    
    // Skip animation if the close price difference is negligible
    // Note: We don't check high/low since they only extend based on current price
    if (Math.abs(animatedPrice - actualPrice) < 0.0001) {
      return;
    }
    
    // Clean up existing animation
    if (priceAnimationRef.current) {
      cancelAnimationFrame(priceAnimationRef.current);
      priceAnimationRef.current = null;
    }
    
    // Easing function for smoother animation
    const easeOutExpo = (t) => {
      return t === 1 ? 1 : 1 - Math.pow(2, -15 * t); // Increased from -10 to -15 for steeper curve
    };
    
    // Animation function - smooth transition between values
    const animate = () => {
      // Update close price with easing
      setAnimatedPrice(prev => {
        if (prev === null || !actualPriceRef.current) return prev;
        
        const diff = actualPriceRef.current.close - prev;
        // Increased animation speed (0.15 = snappier but still smooth)
        const step = diff * 0.15;
        const easedStep = step * easeOutExpo(Math.abs(step) / Math.abs(diff));
        
        // If we're close enough, snap to the actual value
        if (Math.abs(diff) < 0.0001) {
          return actualPriceRef.current.close;
        }
        
        return prev + easedStep;
      });
      
      // Update high price with easing - only extend upward, never retract
      setAnimatedHigh(prev => {
        if (prev === null || !actualPriceRef.current) return prev;
        
        // Only animate if the current price is higher than our animated high
        if (actualPriceRef.current.close > prev) {
          const diff = actualPriceRef.current.close - prev;
          const step = diff * 0.15;
          const easedStep = step * easeOutExpo(Math.abs(step) / Math.abs(diff));
          
          return prev + easedStep;
        }
        
        // If current price is not higher, keep the existing high
        return prev;
      });
      
      // Update low price with easing - only extend downward, never retract
      setAnimatedLow(prev => {
        if (prev === null || !actualPriceRef.current) return prev;
        
        // Only animate if the current price is lower than our animated low
        if (actualPriceRef.current.close < prev) {
          const diff = actualPriceRef.current.close - prev;
          const step = diff * 0.15;
          const easedStep = step * easeOutExpo(Math.abs(step) / Math.abs(diff));
          
          return prev + easedStep;
        }
        
        // If current price is not lower, keep the existing low
        return prev;
      });
      
      // Continue animation unless close price is close enough
      // Note: We don't check high/low convergence since they only extend, never retract
      if (Math.abs(animatedPrice - actualPriceRef.current.close) < 0.0001) {
        priceAnimationRef.current = null;
      } else {
        priceAnimationRef.current = requestAnimationFrame(animate);
      }
    };
    
    // Start animation
    priceAnimationRef.current = requestAnimationFrame(animate);
    
    // Cleanup
    return () => {
      if (priceAnimationRef.current) {
        cancelAnimationFrame(priceAnimationRef.current);
        priceAnimationRef.current = null;
      }
    };
  }, [
    chartData.length > 0 ? chartData[chartData.length - 1].close : null,
    chartData.length > 0 ? chartData[chartData.length - 1].high : null, 
    chartData.length > 0 ? chartData[chartData.length - 1].low : null,
    animatedPrice, animatedHigh, animatedLow, gameState
  ]);

  // Animate multiplier value with easing
  useEffect(() => {
    // Don't skip animation for rugged state - we need to animate down to 0
    if (gameState === 'presale') {
      setDisplayMultiplier(1.0); // Ensure display is at 1.0 in presale
      return;
    }
    
    if (displayMultiplier === currentMultiplier) return;
    
    // Clean up any existing animation frame first
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    
    // Easing function for multiplier animation
    const easeOutExpo = (t) => {
      return t === 1 ? 1 : 1 - Math.pow(2, -15 * t); // Increased from -10 to -15 for steeper curve
    };
    
    const animateValue = () => {
      // If game is rugged but display hasn't reached 0 yet, force faster animation to 0
      if (gameState === 'rugged' && displayMultiplier > 0.05) {
        // Use a larger step for faster drop to 0
        const step = displayMultiplier * 0.2; // Reduced from 0.3 to 0.2 for smoother drop
        const easedStep = step * easeOutExpo(step / displayMultiplier);
        const newValue = displayMultiplier - easedStep;
        
        if (newValue <= 0.05) {
          setDisplayMultiplier(0);
          cancelAnimationFrame(animationFrameRef.current);
          animationFrameRef.current = null;
          return;
        }
        
        setDisplayMultiplier(newValue);
        animationFrameRef.current = requestAnimationFrame(animateValue);
        return;
      }
      else if (gameState === 'rugged') {
        // Final snap to exactly 0
        setDisplayMultiplier(0);
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
        return;
      }
      
      // Regular animation for non-rugged state
      // Calculate step size based on difference
      const diff = currentMultiplier - displayMultiplier;
      // Increased animation speed (0.25 = snappier but still smooth)
      const step = diff * 0.25;
      const easedStep = step * easeOutExpo(Math.abs(step) / Math.abs(diff));
      
      if (Math.abs(diff) < 0.0001) {
        setDisplayMultiplier(currentMultiplier);
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
        return;
      }
      
      const newValue = displayMultiplier + easedStep;
      setDisplayMultiplier(newValue);
      
      animationFrameRef.current = requestAnimationFrame(animateValue);
    };
    
    animationFrameRef.current = requestAnimationFrame(animateValue);
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      if (gridUpdateTimeoutRef.current) {
        clearTimeout(gridUpdateTimeoutRef.current);
        gridUpdateTimeoutRef.current = null;
      }
    };
  }, [currentMultiplier, displayMultiplier, gameState]);

  // Additional effect to immediately respond to multiplier changes during active game
  useEffect(() => {
    if (gameState === 'active' && currentMultiplier !== 1.0) {
      // Immediately update player data when multiplier changes during active game
      const updatedData = generateFakeLeaderboardData(currentMultiplier, true);
      setPlayersData(updatedData);
    }
  }, [currentMultiplier, gameState]);


  // Function to update player percentages during active game
  const updatePlayerPercentages = useCallback(() => {
    if (gameState !== 'active') return;
    
    setPlayersData(prevPlayers => {
      return prevPlayers.map(player => ({
        ...player,
        currentPercent: generateFluctuatingPercent(player.currentPercent, currentMultiplier)
      })).sort((a, b) => b.currentPercent - a.currentPercent); // Sort by percentage descending
    });
  }, [gameState, currentMultiplier]);

  // Function to reset player data for presale
  const resetPlayerData = useCallback(() => {
    setPlayersData(prevPlayers => {
      return prevPlayers.map(player => ({
        ...player,
        currentPercent: 0
      }));
    });
  }, []);
  
  // Handle player percentage updates during active game
  useEffect(() => {
    let playerUpdateInterval = null;
    
    if (gameState === 'active') {
      // IMMEDIATELY update player data when game becomes active
      const immediateData = generateFakeLeaderboardData(currentMultiplier, true);
      setPlayersData(immediateData);
      
      // Then start the interval for continuous updates with rolling values
      playerUpdateInterval = setInterval(() => {
        // Generate new target values but keep players in same positions
        const newTargetData = generateFakeLeaderboardData(currentMultiplier, true);
        
        // Update players with new target values while maintaining order
        setPlayersData(prev => prev.map((player, index) => {
          const targetPlayer = newTargetData[index]; // Keep same position
          return {
            ...player,
            targetPercent: targetPlayer.currentPercent,
            targetValue: targetPlayer.currentValue,
            targetProfit: targetPlayer.profit,
            targetFormattedPercent: targetPlayer.percent
          };
        }));
      }, 500); // Reduced frequency for smoother rolling
    } else if (gameState === 'presale') {
      // Reset player data when entering presale
      const resetData = generateFakeLeaderboardData(1.0, false);
      setPlayersData(resetData);
    } else if (gameState === 'rugged') {
      // Set all players to large negative percentages (they lost everything)
      setPlayersData(prevPlayers => {
        return prevPlayers.map(player => {
          const ruggedPercent = -80 - Math.random() * 20; // Between -80% and -100%
          const currentValue = player.baseAmount * (1 + ruggedPercent / 100);
          const ruggedProfit = currentValue - player.baseAmount;
          const formattedProfit = `${ruggedProfit.toFixed(3)}`;
          const formattedPercent = formatPercentage(ruggedPercent);
          
          return {
            ...player,
            currentPercent: ruggedPercent,
            currentValue: currentValue,
            profit: formattedProfit,
            percent: formattedPercent
          };
        }); // No sorting - keep players in same positions
      });
    }
    
    return () => {
      if (playerUpdateInterval) {
        clearInterval(playerUpdateInterval);
      }
    };
  }, [gameState, currentMultiplier]);

  // Rolling animation effect for player values (like the multiplier animation)
  useEffect(() => {
    if (gameState !== 'active') return;
    
    playersData.forEach((player, index) => {
      const playerId = `${player.address}-${index}`;
      
      // Clean up existing animation
      if (playerAnimationRefs.current[playerId]) {
        cancelAnimationFrame(playerAnimationRefs.current[playerId]);
      }
      
      // Get current animated values or initialize them
      const currentAnimated = animatedPlayerValues[playerId] || {
        percent: player.currentPercent,
        profit: parseFloat(player.profit?.replace('+', '') || '0')
      };
      
      // Target values from the player data
      const targetPercent = player.currentPercent;
      const targetProfit = parseFloat(player.profit?.replace('+', '') || '0');
      
      // Skip animation if values are very close
      if (Math.abs(currentAnimated.percent - targetPercent) < 0.001 && 
          Math.abs(currentAnimated.profit - targetProfit) < 0.001) {
        return;
      }
      
      // Easing function for smooth animation
      const easeOutExpo = (t) => {
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      };
      
      // Animation function
      const animate = () => {
        setAnimatedPlayerValues(prev => {
          const current = prev[playerId] || currentAnimated;
          
          // Calculate steps with easing
          const percentDiff = targetPercent - current.percent;
          const profitDiff = targetProfit - current.profit;
          
          const step = 0.15; // Animation speed
          const percentStep = percentDiff * step;
          const profitStep = profitDiff * step;
          
          const easedPercentStep = percentStep * easeOutExpo(Math.abs(percentStep) / Math.abs(percentDiff || 1));
          const easedProfitStep = profitStep * easeOutExpo(Math.abs(profitStep) / Math.abs(profitDiff || 1));
          
          // Check if we're close enough to snap to target
          if (Math.abs(percentDiff) < 0.001 && Math.abs(profitDiff) < 0.001) {
            playerAnimationRefs.current[playerId] = null;
            return {
              ...prev,
              [playerId]: {
                percent: targetPercent,
                profit: targetProfit
              }
            };
          }
          
          // Continue animation
          const newValues = {
            percent: current.percent + easedPercentStep,
            profit: current.profit + easedProfitStep
          };
          
          playerAnimationRefs.current[playerId] = requestAnimationFrame(animate);
          
          return {
            ...prev,
            [playerId]: newValues
          };
        });
      };
      
      // Start animation
      playerAnimationRefs.current[playerId] = requestAnimationFrame(animate);
    });
    
    // Cleanup function
    return () => {
      Object.values(playerAnimationRefs.current).forEach(animationId => {
        if (animationId) cancelAnimationFrame(animationId);
      });
    };
  }, [playersData, gameState]);

  // Helper function to generate fake dynamic leaderboard data for demo
  const generateFakeLeaderboardData = (chartMultiplier, isActive = false) => {
    if (!isActive) {
      // During presale or inactive, show all zeros but keep base amounts
      return playersData.map(player => ({
        ...player,
        currentPercent: 0,
        currentValue: player.baseAmount, // Show starting value
        profit: "0.000",
        percent: "0.0%"
      }));
    }
    
    // Calculate the percentage change from the 1.0x baseline
    const percentageChange = (chartMultiplier - 1.0) * 100;
    
    // console.log('DEBUG - Chart Multiplier:', chartMultiplier, 'Percentage Change:', percentageChange);
    
    const updatedPlayers = playersData.map((player, index) => {
      // Each player's percentage should be based on chart movement with small individual variation
      // Add small individual variation based on player index for consistent "personality"
      const playerSeed = (index + 1) * 0.1; // Each player gets a unique seed
      
      // Reduce variation significantly to minimize flashing
      const timeVariation = Math.sin(Date.now() * 0.001 + playerSeed) * 0.8; // Reduced from ±2% to ±0.8% and slower time
      const randomVariation = (Math.random() - 0.5) * 0.5; // Small random variation for realism
      const baseVariation = timeVariation + randomVariation;
      const playerPercent = percentageChange + baseVariation;
      
      // Calculate current value: baseAmount * (1 + percentageChange/100)
      const currentValue = player.baseAmount * (1 + playerPercent / 100);
      
      // Calculate profit amount (difference from base amount)
      const profitAmount = currentValue - player.baseAmount;
      const formattedProfit = profitAmount === 0 ? "0.000" : (profitAmount > 0 ? `+${profitAmount.toFixed(3)}` : `${profitAmount.toFixed(3)}`);
      const formattedPercent = formatPercentage(playerPercent);
      
      return {
        ...player,
        currentPercent: playerPercent,
        currentValue: currentValue,
        profit: formattedProfit,
        percent: formattedPercent
      };
    });
    
    // Always maintain the same order - no sorting
    return updatedPlayers;
  };

  useEffect(() => {
    testGameFlow()
  }, [])

  return (
    <div className="app-container">
      
      <div className="game-graph-container" style={{ height: containerHeight }}>
        <div className="game-content">
          {/* Unified container for both chart and leaderboard */}
          <div className="unified-container">
            
            
            {/* Chart area with candles */}
            <div className="chart-container"
                 ref={chartContainerRef}
                 style={{ 
                  overflow: 'visible', 
                  position: 'relative',
                  animation: gameState == "rugged" ? `shake-4 0.5s cubic-bezier(.36,.07,.19,.97) both` : 'none'
                }}>
                 
{/* Explosion effect and milestone text */}
{gameState == "rugged" && (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
    {/* Explosion effect */}
    <div className="relative">
      <div className="absolute -inset-12 animate-pulse" style={{ 
        background: `radial-gradient(circle, red 0%, transparent 70%)`,
        animation: 'pulse 1s cubic-bezier(0,0,0.2,1) infinite',
        transform: 'scale(1)'
      }} />
      
      {/* Milestone text with fade effect */}
      <div 
        className="text-6xl font-extrabold"
        style={{ 
          color: "red",
          opacity: 0.6,
          transition: 'opacity 1s ease',
          textShadow: `0 0 10px red, 0 0 20px red`
        }}
      >
        Rugged
      </div>
    </div>
  </div>
)}


              <div className="chart-area" style={{ overflow: 'visible' }}>
                {/* Canvas-based chart */}
                <CanvasChart
                  chartData={displayedChartData}
                  currentMultiplier={currentMultiplier}
                  displayMultiplier={displayMultiplier}
                  animatedPrice={animatedPrice}
                  animatedHigh={animatedHigh}
                  animatedLow={animatedLow}
                  gameState={gameState}
                  isTestRunning={isTestRunning}
                  isRugged={isRugged}
                  gridLineMultipliers={gridLineMultipliers}
                  norm={norm}
                  activeTradesMap={displayedTrades}
                  windowWidth={windowWidth}
                  chartContainerRef={chartContainerRef}
                />

                
                
                {/* Game state overlays */}
                {isTestRunning && gameState === 'presale' && (
                  <PresaleOverlay countdownTime={countdownTime} />
                )}
              </div>
            </div>
            
          </div>
        </div>
      </div>
      {/* Add resize handle */}
      <div 
        className="resize-handle"
        onMouseDown={handleMouseDown}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '8px',
          cursor: 'ns-resize',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.2))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}
      >
        <div style={{
          width: '40px',
          height: '4px',
          background: 'rgba(255,255,255,0.3)',
          borderRadius: '2px'
        }} />
      </div>

    </div>
  );
}

function PresaleOverlay({ countdownTime }) {
  // Format the countdown to always show one decimal place
  const formattedCountdown = typeof countdownTime === 'number' 
    ? countdownTime.toFixed(1) 
    : '0.0';
  
  // Responsive adjustments
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 600;
  const countdownBoxPadding = isMobile ? '6px 16px' : '10px 40px';
  const countdownFontSize = isMobile ? '28px' : '50px';
  const nextRoundFontSize = isMobile ? '12px' : '16px';
  const countdownBoxMarginLeft = isMobile ? '32px' : '0';
  const countdownBoxAlignSelf = isMobile ? 'flex-start' : 'center';
  
  return (
    <div className="game-overlay presale-overlay" style={{
      background: 'none',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      width: '100%',
      position: 'absolute',
      top: 0,
      left: 0,
      zIndex: 10
    }}>
      {/* PRESALE text and subtitle positioned at the top left */}
      <div style={{
        position: 'absolute',
        top: '15px',
        left: '50px',
        zIndex: 20
      }}>
        <div style={{
          fontFamily: 'Chewy, cursive',
          fontWeight: 'bold',
          fontSize: '22px',
          color: 'white',
          marginBottom: '2px'
        }}>
          PRESALE
        </div>
        <div style={{
          fontFamily: 'Inter, Arial, sans-serif',
          fontSize: '11px',
          color: 'white'
        }}>
          <div>Buy a guaranteed position at</div>
          <div><span style={{ color: '#2BFF64', fontWeight: 'bold' }}>1.00x</span> before the round starts</div>
        </div>
      </div>

      {/* Centered content with countdown */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
      }}>
        {/* Countdown without corner design */}
        <div style={{
          position: 'relative',
          padding: countdownBoxPadding,
          marginLeft: countdownBoxMarginLeft,
          alignSelf: countdownBoxAlignSelf,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {/* Next round text inside the box */}
          <div style={{
            textAlign: 'center',
            marginBottom: '10px',
            color: 'white',
            fontFamily: 'monospace',
            fontSize: nextRoundFontSize,
            zIndex: 1
          }}>
            NEXT ROUND IN...
          </div>
          {/* Countdown number with decimal - using Chewy font */}
          <div style={{
            color: 'white',
            fontFamily: 'Chewy, cursive',
            fontSize: countdownFontSize,
            fontWeight: 'bold',
            zIndex: 1
          }}>
            {formattedCountdown}
          </div>
        </div>
      </div>
    </div>
  );
}


export default function App() {
  return <GameGraph />;
}
