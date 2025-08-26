import { useState } from "react";

function Counter() {
  // countというStateを定義。初期値は0
  const [count, setCount] = useState(0);

  // ボタンが押されたら、countを1増やす関数
  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <p>現在のカウント: {count}</p>
      <button onClick={handleClick}>クリックして増やす</button>
    </div>
  );
}
export default Counter;
