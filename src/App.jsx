import { useState } from "react";
import "./index.css";

function Calculator() {
  const [input, setInput] = useState("0");

  const operators =
    input.includes("+") ||
    input.includes("-") ||
    input.includes("*") ||
    input.includes("/");

  const lastElementInput =
    [...input].reverse()[0] === "+" ||
    [...input].reverse()[0] === "-" ||
    [...input].reverse()[0] === "*" ||
    [...input].reverse()[0] === "/" ||
    [...input].reverse()[0] === ".";

  function getSquareRoot() {
    input.length > 17 || lastElementInput || operators
      ? input.slice(0, -1)
      : setInput(String(Math.sqrt(input)));
  }

  function getDoubleCount() {
    input.length > 17 || lastElementInput || operators
      ? input.slice(0, -1)
      : setInput(String(input * 2));
  }

  function clearEntry() {
    if (input.length === 1 || input === "0") {
      setInput("0");
    } else {
      setInput(input.slice(0, -1));
    }
  }

  function handleCalc(value) {
    const anyOperator =
      value === "+" ||
      value === "-" ||
      value === "*" ||
      value === "/" ||
      value === ".";

    if (anyOperator) {
      setInput(
        lastElementInput || input.length > 17
          ? input.slice(0, -1) + value
          : input + value
      );
    } else if (value === "C") {
      setInput("0");
    } else if (value === ".") {
      setInput(input === "0" ? "0" + "." : input + ".");
    } else if (value === "=") {
      lastElementInput ? "" : setInput(String(eval(input)));
    } else if (input.length > 17) {
      setInput(input.slice(0, -1) + value);
    } else {
      setInput(input === "0" ? value : input + value);
    }
  }

  return (
    <div className="calculator-container">
      <h1 className="calculator-title">UseState Calculator</h1>
      <div className="calculator">
        <div className="display">{input}</div>
        <div className="increment-buttons">
          <button onClick={getSquareRoot} className="increment">
            √
          </button>
          <button onClick={getDoubleCount} className="decrement">
            Х2
          </button>
        </div>
        <div className="buttons">
          <button onClick={() => handleCalc("1")}>1</button>
          <button onClick={() => handleCalc("2")}>2</button>
          <button onClick={() => handleCalc("3")}>3</button>
          <button onClick={() => handleCalc("+")} className="operator">
            +
          </button>
          <button onClick={() => handleCalc("4")}>4</button>
          <button onClick={() => handleCalc("5")}>5</button>
          <button onClick={() => handleCalc("6")}>6</button>
          <button onClick={() => handleCalc("-")} className="operator">
            -
          </button>
          <button onClick={() => handleCalc("7")}>7</button>
          <button onClick={() => handleCalc("8")}>8</button>
          <button onClick={() => handleCalc("9")}>9</button>
          <button onClick={() => handleCalc("*")} className="operator">
            ×
          </button>
          <button onClick={() => handleCalc("0")}>0</button>
          <button onClick={() => handleCalc(".")}>,</button>
          <button onClick={() => handleCalc("=")} className="equals">
            =
          </button>
          <button onClick={() => handleCalc("/")} className="operator">
            ÷
          </button>
          <button onClick={() => handleCalc("C")} className="clear">
            C
          </button>
          <button onClick={clearEntry} className="clear">
            CE
          </button>
        </div>
      </div>
      <div className="technologies-used">
        <p>
          <strong>Technologies used:</strong> React, JSX, CSS Modules,
          JavaScript (useState, events handling)
        </p>
      </div>
    </div>
  );
}

export default Calculator;
