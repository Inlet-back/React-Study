import "./App.css";
import { useState } from "react";

function App() {
  // ダミーのTodoデータ
  const [todos, setTodos] = useState([
    { id: 1, text: "Reactの基礎を学ぶ", completed: false },
    { id: 2, text: "Todoアプリを完成させる", completed: false },
    { id: 3, text: "休憩する", completed: false },
  ]);

  const [inputText, setInputText] = useState(""); // 入力値用のState

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const handleAddTodo = () => {
    if (inputText.trim() === "") return; // 空の場合は追加しない
    const newTodo = {
      id: Date.now(), // idはユニークな値にする
      text: inputText,
      completed: false, // 新しいTodoは未完了
    };
    // スプレッド構文で新しい配列を作成
    setTodos([...todos, newTodo]); // TODO:適切なものに変更
    setInputText(""); // 入力フォームを空にする
  };
  const handleToggleTodo = (id) => {
    const newTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(newTodos);
  };

  const handleDeleteTodo = (id) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  return (
    <div>
      <h1>Todo App</h1>
      <ul>
        {/* JavaScriptの配列をmapでリスト要素に変換 */}
        {todos.map((todo) => (
          // App.jsxのli要素
          <li
            key={todo.id}
            className={todo.completed ? "completed" : ""}
            onClick={() => handleToggleTodo(todo.id)}
          >
            {todo.text}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteTodo(todo.id);
              }}
            >
              削除
            </button>
          </li>
        ))}
        <input type="text" value={inputText} onChange={handleInputChange} />
        <button onClick={handleAddTodo}>追加</button>
      </ul>
    </div>
  );
}
export default App;
