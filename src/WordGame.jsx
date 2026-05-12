import { useState, useRef } from 'react';

const WordGame = ({ firstWord }) => {
  const [word, setWord] = useState(firstWord || '리액트');
  const [userInput, setUserInput] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false); // 틀렸을 때 빨간색 표시용
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    
    if (word[word.length - 1] === userInput[0]) {
      setWord(userInput);
      setMessage('정답입니다! 다음 단어는?');
      setIsError(false);
    } else {
      setMessage('땡! 다시 생각해보세요.');
      setIsError(true);
    }
    setUserInput('');
    inputRef.current.focus();
  };

  return (
    <div className="game-container">
      <div className="card">
        <h1 className="title">끝말잇기 🎮</h1>
        <div className="word-display">
          <span className="label">현재 단어</span>
          <div className="current-word">{word}</div>
        </div>
        
        <div className="input-group">
          <input
            ref={inputRef}
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyUp={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="여기에 입력..."
            className="game-input"
          />
          <button onClick={handleSubmit} className="game-button">전송</button>
        </div>
        
        <p className={`message ${isError ? 'error' : 'success'}`}>
          {message}
        </p>
      </div>
    </div>
  );
};

export default WordGame;