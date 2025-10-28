import React, { useState } from "react";
import axios from "axios";

function BoardComponent() {
  const [board, setBoard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBoard = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get("http://localhost:8080/board");
      setBoard(response.data);
    } catch (err) {
      console.error(err);
      setError("데이터를 가져오는 중 오류 발생");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Board 정보</h1>
      <button onClick={fetchBoard}>Board 가져오기</button>

      {loading && <p>로딩중...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {board && (
        <div style={{ marginTop: "20px" }}>
          <h2>제목: {board.title}</h2>
          <p>내용: {board.content}</p>
        </div>
      )}
    </div>
  );
}

export default BoardComponent;
