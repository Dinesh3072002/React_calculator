import React, { useState } from "react";
import { evaluate } from "mathjs"; 

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      const result = evaluate(input); 
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calc-main">
      <h2>Math Calculator</h2>
      <input
        type="text"
        value={input}
        placeholder="Enter a value"
        onChange={(e) => setInput(e.target.value)}
      />
      <div className="calc-head">
        <div>
          <button onClick={() => handleClick("7")} className="num-btn">7</button>
          <button onClick={() => handleClick("8")} className="num-btn">8</button>
          <button onClick={() => handleClick("9")} className="num-btn">9</button>
          <button onClick={() => handleClick("/")} className="op-btn">/</button>
        </div>
        <div>
          <button onClick={() => handleClick("4")} className="num-btn">4</button>
          <button onClick={() => handleClick("5")} className="num-btn">5</button>
          <button onClick={() => handleClick("6")} className="num-btn">6</button>
          <button onClick={() => handleClick("*")} className="op-btn">*</button>
        </div>
        <div>
          <button onClick={() => handleClick("1")} className="num-btn">1</button>
          <button onClick={() => handleClick("2")} className="num-btn">2</button>
          <button onClick={() => handleClick("3")} className="num-btn">3</button>
          <button onClick={() => handleClick("-")} className="op-btn">-</button>
        </div>
        <div>
          <button onClick={() => handleClick("0")} className="num-btn">0</button>
          <button onClick={() => handleClick(".")} className="num-btn">.</button>
          <button onClick={handleCalculate} className="op-btn">=</button>
          <button onClick={() => handleClick("+")} className="op-btn">+</button>
        </div>
        <div>
          <button className="clear-btn" onClick={handleClear}>Clear</button>
        </div>
      </div>
    </div>
  );
}
