import { useState } from 'react';
import styles from './TodoItem.module.css'; // 객체 형태로 불러옴

function TodoItem({ todo, onDelete, onToggle, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false); // 수정 모드 여부
  const [newText, setNewText] = useState(todo.text); // 수정할 글자

  const handleUpdate = () => {
    onUpdate(todo.id, newText); // 부모에게 변경된 내용 전달
    setIsEditing(false); // 수정 모드 종료
  };

  return (
    <li className="todo-item">
      {isEditing ? (
        <>
          <input 
            value={newText} 
            onChange={(e) => setNewText(e.target.value)} 
            onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
          />
          <button onClick={handleUpdate}>저장</button>
        </>
      ) : (
        <>
          <span 
            onDoubleClick={() => setIsEditing(true)} // 더블 클릭 시 수정 모드
            style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
          >
            {todo.text} <small style={{ fontSize: '10px', color: '#888' }}>({todo.date})</small>
          </span>
          <button onClick={() => setIsEditing(true)}>수정</button>
        </>
      )}
      <button onClick={() => onDelete(todo.id)}>삭제</button>
    </li>
  );
}

export default TodoItem;