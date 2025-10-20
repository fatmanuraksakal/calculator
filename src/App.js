import React, { useState } from "react";
import "./App.css";

function App() {
  const [expr, setExpr] = useState("");
  const handleClick = (value) => {
    const operators = ["+", "-", "*", "/"];
    const lastChar = expr.slice(-1);

    if (operators.includes(value)) {
      if (!expr && value !== "-") return;
      if (operators.includes(lastChar)) {
        setExpr(expr.slice(0, -1) + value);
        return;
      }
    }

    if (value === ".") {
      const parts = expr.split(/[\+\-\*\/]/);
      const lastPart = parts[parts.length - 1];
      if (lastPart.includes(".")) return;
      if (lastPart === "") {
        setExpr(expr + "0.");
        return;
      }
    }

    setExpr(expr + value);
  };

  const clearAll = () => setExpr("");
  const backspace = () => setExpr(expr.slice(0, -1));

  const evaluate = () => {
    if (!expr) return;
    const lastChar = expr.slice(-1);
    if (["+", "-", "*", "/"].includes(lastChar)) {
      setExpr(expr.slice(0, -1));
      return;
    }
    try {
      const result = Function(`"use strict"; return (${expr})`)();
      setExpr(String(result));
    } catch (e) {
      setExpr("Hata");
      setTimeout(() => setExpr(""), 800);
    }
  };

  return (
    <div className="page">
      <div className="calculator">
        <div className="display" title={expr}>
          {expr || "0"}
        </div>

        <div className="buttons">
          <button className="btn func" onClick={clearAll}>C</button>
          <button className="btn func" onClick={backspace}>⌫</button>
          <button className="btn op" onClick={() => handleClick("%")}>%</button>
          <button className="btn op" onClick={() => handleClick("/")}>÷</button>

          <button className="btn" onClick={() => handleClick("7")}>7</button>
          <button className="btn" onClick={() => handleClick("8")}>8</button>
          <button className="btn" onClick={() => handleClick("9")}>9</button>
          <button className="btn op" onClick={() => handleClick("*")}>×</button>

          <button className="btn" onClick={() => handleClick("4")}>4</button>
          <button className="btn" onClick={() => handleClick("5")}>5</button>
          <button className="btn" onClick={() => handleClick("6")}>6</button>
          <button className="btn op" onClick={() => handleClick("-")}>−</button>

          <button className="btn" onClick={() => handleClick("1")}>1</button>
          <button className="btn" onClick={() => handleClick("2")}>2</button>
          <button className="btn" onClick={() => handleClick("3")}>3</button>
          <button className="btn op" onClick={() => handleClick("+")}>+</button>

          <button className="btn wide" onClick={() => handleClick("0")}>0</button>
          <button className="btn" onClick={() => handleClick(".")}>.</button>
          <button className="btn equals" onClick={evaluate}>=</button>
        </div>
      </div>
    </div>
  );
}

export default App;
