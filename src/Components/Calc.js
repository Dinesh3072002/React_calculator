import React, { useState } from "react";



export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div class="calc-main">
      <h2>Math Calculator</h2>
      <input
        type="text"
        value={input}
        placeholder="enter a value"
        onChange={(e) => setInput(e.target.value)} />
      <div class="calc-head">
        <div>
          <button onClick={() => handleClick("7")} class="num-btn">7</button>
          <button onClick={() => handleClick("8")} class="num-btn">8</button>
          <button onClick={() => handleClick("9")} class="num-btn">9</button>
          <button onClick={() => handleClick("/")} class="op-btn">/</button>
        </div>
        <div>
          <button onClick={() => handleClick("4")} class="num-btn">4</button>
          <button onClick={() => handleClick("5")} class="num-btn">5</button>
          <button onClick={() => handleClick("6")} class="num-btn">6</button>
          <button onClick={() => handleClick("*")} class="op-btn">*</button>
        </div>
        <div>
          <button onClick={() => handleClick("1")} class="num-btn">1</button>
          <button onClick={() => handleClick("2")} class="num-btn">2</button>
          <button onClick={() => handleClick("3")} class="num-btn">3</button>
          <button onClick={() => handleClick("-")} class="op-btn">-</button>
        </div>
        <div>
          <button onClick={() => handleClick("0")} class="num-btn">0</button>
          <button onClick={() => handleClick(".")} class="num-btn">.</button>
          <button onClick={handleCalculate} class="op-btn">=</button>
          <button onClick={() => handleClick("+")} class="op-btn">+</button>
        </div>
        <div>
          <button class="clear-btn" onClick={handleClear}>Clear</button>
        </div>
      </div>
    </div>
  );
}
