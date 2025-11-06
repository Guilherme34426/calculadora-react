import { useState } from "react";
import Button from "./Button";
import Display from "./Display";

const Calculator = () => {
  const [value, setValue] = useState("");

  const handleClick = (val) => {
    if (val === "=") {
      try {
        setValue(eval(value).toString());
      } catch {
        setValue("Erro");
      }
      return;
    }

    if (val === "C") {
      setValue("");
      return;
    }

    setValue(value + val);
  };

  return (
    <div
      style={{
        width: "300px",
        margin: "60px auto",
        padding: "20px",
        background: "#fafafa",
        borderRadius: "18px",
        border: "3px solid #dcdcdc",
        boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
      }}
    >
      <Display value={value} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px",
        }}
      >
        <Button onClick={() => handleClick("7")}>7</Button>
        <Button onClick={() => handleClick("8")}>8</Button>
        <Button onClick={() => handleClick("9")}>9</Button>
        <Button className="operator" onClick={() => handleClick("/")}>/</Button>

        <Button onClick={() => handleClick("4")}>4</Button>
        <Button onClick={() => handleClick("5")}>5</Button>
        <Button onClick={() => handleClick("6")}>6</Button>
        <Button className="operator" onClick={() => handleClick("*")}>*</Button>

        <Button onClick={() => handleClick("1")}>1</Button>
        <Button onClick={() => handleClick("2")}>2</Button>
        <Button onClick={() => handleClick("3")}>3</Button>
        <Button className="operator" onClick={() => handleClick("-")}>-</Button>

        <Button onClick={() => handleClick("0")}>0</Button>
        <Button onClick={() => handleClick(".")}>.</Button>
        <Button className="equal" onClick={() => handleClick("=")}>=</Button>
        <Button className="operator" onClick={() => handleClick("+")}>+</Button>

        <Button className="operator" onClick={() => handleClick("C")}>C</Button>
      </div>
    </div>
  );
};

export default Calculator;
