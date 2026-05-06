import { useState, useRef } from 'react';

function TodoInput({ onAdd }) {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null); // 1. 레퍼런스 생성

  const handleSubmit = (e) => {
    e.preventDefault(); // 페이지 새로고침 방지
    if (!inputValue.trim()) return; // 빈 값 방지

    onAdd(inputValue); // 부모가 준 함수 실행
    setInputValue(''); // 입력창 비우기

    // 3. 할 일 추가 후 입력창에 포커스 주기
    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={inputRef} // 2. 요소와 연결 
        value={inputValue} 
        onChange={(e) => setInputValue(e.target.value)} 
        placeholder="할 일을 입력하세요"
      />
      <button type="submit">추가</button>
    </form>
  );
}

export default TodoInput;