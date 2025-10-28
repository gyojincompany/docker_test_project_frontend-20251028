import { useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [board, setBoard] = useState(null);

  const fetchBoard = async () => {
    try {
      const res = await axios.get("http://localhost:8080/board");
      setBoard(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="App">
      <h1>Board 백엔드 연결 테스트</h1>
      <button onClick={fetchBoard}>Board 연결</button>
      <hr />
      {board && (
        <div>
          <h2>번호 : {board.id}</h2>
          <h2>제목 : {board.title}</h2>
          <h2>내용 : {board.content}</h2>
        </div>
      )}
    </div>
  );
}

export default App;
