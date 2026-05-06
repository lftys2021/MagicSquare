// hooks/useMagicSquare.js
import { useState, useEffect, useRef } from 'react';
import { validateGrid, checkMagicSum } from '../utils/magicSquareUtils';

export const useMagicSquare = (size) => {
  const [grid, setGrid] = useState([]);
  const [history, setHistory] = useState([]);
  const [isComplete, setIsComplete] = useState(false);
  const [errors, setErrors] = useState([]);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);

  // 초기화 로직...
  useEffect(() => {
    resetGame();
  }, [size]);

  // 게임 초기화
  const resetGame = () => {
    const newGrid = Array(size * size).fill('');
    setGrid(newGrid);
    setHistory([]);
    setTargetSum((size * (size * size + 1)) / 2);
    setIsComplete(false);
    setErrors([]);
    setSeconds(0);
    setIsActive(false);
    stopTimer();
  };

  // 입력 핸들러 로직...
  const handleInputChange = (index, value) => {
    if (isComplete) return;
    if (!isActive) startTimer();

    const newGrid = [...grid];
    if (value !== '' && (parseInt(value) < 1 || isNaN(value))) return;
    
    // 이전 상태 저장 (Undo용)
    setHistory(prev => [...prev, [...grid]]);
    
    newGrid[index] = value === '' ? '' : parseInt(value);
    setGrid(newGrid);
    
    const isValid = validateGrid(newGrid);
    if (isValid) checkMagicSum(newGrid);
  };
  
  // Undo 로직...
  const undo = () => {
    if (history.length === 0 || isComplete) return;
    const previousGrid = history[history.length - 1];
    setGrid(previousGrid);
    setHistory(prev => prev.slice(0, -1));
    validateGrid(previousGrid);
  };

  return {
    grid, setGrid, isComplete, errors, seconds,
    handleInputChange, undo, resetGame, // 필요한 함수들 반환
  };
};