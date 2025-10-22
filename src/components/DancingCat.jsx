import { useState, useEffect } from 'react';
import './DancingCat.css';
import catImage from '../assets/images/cat.svg';

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true);
  const [speed, setSpeed] = useState(1); // 1 = 보통, 0.5 = 느림, 2 = 빠름

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  const changeSpeed = (newSpeed) => {
    setSpeed(newSpeed);
  };

  // 키보드 단축키
  useEffect(() => {
    const handleKeyPress = (e) => {
      switch(e.key.toLowerCase()) {
        case ' ': // 스페이스바 - 재생/정지
          e.preventDefault();
          setIsAnimating(prev => !prev);
          break;
        case '1': // 느린 속도
          setSpeed(0.5);
          break;
        case '2': // 보통 속도
          setSpeed(1);
          break;
        case '3': // 빠른 속도
          setSpeed(2);
          break;
        case 'arrowup': // 위 화살표 - 속도 증가
          setSpeed(prev => Math.min(prev + 0.25, 3));
          break;
        case 'arrowdown': // 아래 화살표 - 속도 감소
          setSpeed(prev => Math.max(prev - 0.25, 0.25));
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="dancing-cat-container">
      <h1 className="title">춤추는 고양이</h1>

      <div className="stage">
        <img
          src={catImage}
          alt="Dancing Cat"
          className={`cat ${isAnimating ? 'dancing' : ''}`}
          style={{
            animationDuration: isAnimating ? `${4 / speed}s` : undefined
          }}
        />
      </div>

      <div className="controls">
        <button
          onClick={toggleAnimation}
          className="control-button"
          aria-label={isAnimating ? '정지' : '시작'}
        >
          {isAnimating ? '⏸ 정지' : '▶ 시작'}
        </button>

        <div className="speed-controls">
          <label className="speed-label">속도 조절:</label>
          <div className="speed-buttons">
            <button
              onClick={() => changeSpeed(0.5)}
              className={`speed-button ${speed === 0.5 ? 'active' : ''}`}
            >
              🐌 느림
            </button>
            <button
              onClick={() => changeSpeed(1)}
              className={`speed-button ${speed === 1 ? 'active' : ''}`}
            >
              🚶 보통
            </button>
            <button
              onClick={() => changeSpeed(2)}
              className={`speed-button ${speed === 2 ? 'active' : ''}`}
            >
              🏃 빠름
            </button>
          </div>
        </div>
      </div>

      <div className="keyboard-shortcuts">
        <h3>⌨️ 키보드 단축키</h3>
        <div className="shortcut-list">
          <div className="shortcut-item">
            <kbd>Space</kbd>
            <span>재생/정지</span>
          </div>
          <div className="shortcut-item">
            <kbd>1</kbd>
            <span>느린 속도</span>
          </div>
          <div className="shortcut-item">
            <kbd>2</kbd>
            <span>보통 속도</span>
          </div>
          <div className="shortcut-item">
            <kbd>3</kbd>
            <span>빠른 속도</span>
          </div>
          <div className="shortcut-item">
            <kbd>↑</kbd>
            <span>속도 증가</span>
          </div>
          <div className="shortcut-item">
            <kbd>↓</kbd>
            <span>속도 감소</span>
          </div>
        </div>
      </div>

      <div className="description">
        <p>버튼을 클릭하거나 키보드로 춤을 제어하세요!</p>
        <p className="speed-indicator">현재 속도: {speed}x</p>
      </div>
    </div>
  );
}

export default DancingCat;
