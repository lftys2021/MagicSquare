import React, { useState, useEffect, useRef } from 'react';
import './css/MagicSquareGame.css';

const MagicSquareGame = () => {
  const [size, setSize] = useState(3);
  const [grid, setGrid] = useState([]);
  const [history, setHistory] = useState([]); // Undo를 위한 히스토리
  const [isComplete, setIsComplete] = useState(false);
  const [targetSum, setTargetSum] = useState(0);
  const [errors, setErrors] = useState([]);
  
  // 타이머 상태
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef(null);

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

  // 타이머 로직
  const startTimer = () => {
    if (!isActive && !isComplete) {
      setIsActive(true);
      timerRef.current = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
    setIsActive(false);
  };

  

  // 힌트 기능: 정답의 30%를 랜덤하게 채워줌
  const giveHint = () => {
    if (size % 2 === 0) {
      alert("현재 힌트는 홀수 차수만 지원합니다.");
      return;
    }
    const solution = generateMagicSquare(size);
    const newGrid = [...grid];
    const hintCount = Math.floor(size * size * 0.3);
    
    let added = 0;
    while (added < hintCount) {
      const randIdx = Math.floor(Math.random() * (size * size));
      if (newGrid[randIdx] === '') {
        newGrid[randIdx] = solution[randIdx];
        added++;
      }
    }
    setGrid(newGrid);
    validateGrid(newGrid);
  };

  // 입력 핸들러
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

  // Undo 기능
  const undo = () => {
    if (history.length === 0 || isComplete) return;
    const previousGrid = history[history.length - 1];
    setGrid(previousGrid);
    setHistory(prev => prev.slice(0, -1));
    validateGrid(previousGrid);
  };

  const validateGrid = (currentGrid) => {
    const newErrors = [];
    const maxVal = size * size;
    const seen = {};
    currentGrid.forEach((val, idx) => {
      if (val === '') return;
      if (val <= 0 || val > maxVal) newErrors.push(idx);
      if (seen[val] !== undefined) {
        newErrors.push(idx);
        newErrors.push(seen[val]);
      } else {
        seen[val] = idx;
      }
    });
    setErrors([...new Set(newErrors)]);
    return newErrors.length === 0;
  };

  const checkMagicSum = (currentGrid) => {
    if (currentGrid.includes('') || currentGrid.length === 0) return;
    const matrix = [];
    for (let i = 0; i < size; i++) matrix.push(currentGrid.slice(i * size, i * size + size));
    
    const sums = [];
    for (let i = 0; i < size; i++) {
      let rS = 0, cS = 0;
      for (let j = 0; j < size; j++) { rS += matrix[i][j]; cS += matrix[j][i]; }
      sums.push(rS, cS);
    }
    let d1 = 0, d2 = 0;
    for (let i = 0; i < size; i++) { d1 += matrix[i][i]; d2 += matrix[i][size - 1 - i]; }
    sums.push(d1, d2);

    if (sums.every(s => s === targetSum)) {
      setIsComplete(true);
      stopTimer();
    }
  };

  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="game-container">
      <h1 className="title">Magic Square Challenge</h1>
      
      <div className="status-bar">
        <div className="stat-box">Time: <span>{formatTime(seconds)}</span></div>
        <div className="stat-box">Sum: <span>{targetSum}</span></div>
      </div>

      <div className="controls">
        <button onClick={undo} disabled={history.length === 0 || isComplete}>Undo</button>
        <button onClick={giveHint} disabled={isComplete}>Hint</button>
        <button onClick={resetGame}>Reset</button>
        <input 
          type="number" 
          value={size} 
          min="3"
          onChange={(e) => setSize(Math.max(3, parseInt(e.target.value) || 3))}
        />
      </div>

      <div 
        className={`grid-board ${isComplete ? 'victory-animation' : ''}`}
        style={{ gridTemplateColumns: `repeat(${size}, 60px)` }}
      >
        {grid.map((val, idx) => (
          <input
            key={idx}
            type="number"
            value={val}
            className={`grid-input ${errors.includes(idx) ? 'error' : ''} ${isComplete ? 'success' : ''}`}
            onChange={(e) => handleInputChange(idx, e.target.value)}
            disabled={isComplete}
          />
        ))}
      </div>

      {isComplete && (
        <div className="modal">
          <h2>🎉 CLEAR! 🎉</h2>
          <p>소요 시간: {formatTime(seconds)}</p>
          <button onClick={resetGame}>다시 하기</button>
        </div>
      )}
    </div>
  );
};

export default MagicSquareGame;