

import { useState, useEffect } from 'react' // 1. 상태를 쓰기 위해 불러옵니다.
import Header from './Header';
import TodoInput from './TodoInput';
import TodoItem from './TodoItem';
import './App.css';

function App() {
  const title = '머리';
  const color = 'Blue';

  const [todos, setTodos] = useState(() => {
    // 1. 로컬스토리지에서 'todos'라는 이름의 데이터를 가져옵니다.
    const savedTodos = localStorage.getItem('todos');
    // 2. 데이터가 있으면 JSON으로 변환해서 반환하고, 없으면 빈 배열로 시작합니다.
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // 새로운 할 일을 추가하는 함수
  const addTodo = (text) => {
    const now = new Date();
    const dateString = `${now.getMonth() + 1}/${now.getDate()} ${now.getHours()}:${now.getMinutes()}`;

    const newTodo = { 
      id: Date.now(), 
      text: text, 
      done: false, 
      date: dateString // 날짜 정보 추가
    };
    
    setTodos([...todos, newTodo]); // 기존 리스트에 새 항목 추가
  };

  // 1. 삭제 기능: 특정 id만 제외한 새로운 배열을 만듭니다 (filter 사용)
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id != id));
  };

  // 2. 완료 체크: 특정 id의 done 값을 반전시킵니다 (map 사용)
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? {...todo, done: !todo.done} : todo
    ));
  };

  //3. 수정 기능을 위한 함수도 추가하세요
  const updateTodo = (id, newText) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  // App.jsx 내부 return 문 직전
  const totalCount = todos.length;
  const completedCount = todos.filter(todo => todo.done).length;

  const [filter, setFilter] = useState('ALL'); // 'ALL', 'ACTIVE', 'DONE' 중 하나

  // 필터링된 결과만 추려내기 (실제 렌더링에 사용)
  const filteredTodos = todos.filter(todo => {
    if (filter === 'ACTIVE') return !todo.done;
    if (filter === 'DONE') return todo.done;
    return true; // 'ALL'인 경우
  });

  useEffect(() => {
    // todos 배열이 변경될 때마다 로컬스토리지에 문자열 형태로 저장합니다.
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]); // 의존성 배열에 todos를 넣어 감시합니다.

  return (
    
    <div className="todo-container" style={{ padding: '20px' }}>
      <Header title={title} color={color}/>

      <h1 className="todo-title">My To-Do List</h1>

      {/* 탭 버튼 추가 */}
      <div className="filter-tabs">
        <button onClick={() => setFilter('ALL')} style={{ fontWeight: filter === 'ALL' ? 'bold' : 'normal' }}>전체 보기</button>
        <button onClick={() => setFilter('ACTIVE')} style={{ fontWeight: filter === 'ACTIVE' ? 'bold' : 'normal' }}>진행 중</button>
        <button onClick={() => setFilter('DONE')} style={{ fontWeight: filter === 'DONE' ? 'bold' : 'normal' }}>완료됨</button>
      </div>

      <TodoInput onAdd={addTodo} />
      <ul>
        {filteredTodos.map(todo => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onDelete={deleteTodo} // 함수 전달
            onToggle={toggleTodo} // 함수 전달
          />
        ))}
      </ul>

      {/* return 문 안 적절한 위치에 추가 */}
      <div className="todo-stats">
        전체 {totalCount}개 중 {completedCount}개 완료 
        (남은 할 일: {totalCount - completedCount}개)
      </div>
    </div>
  );
}

export default App;