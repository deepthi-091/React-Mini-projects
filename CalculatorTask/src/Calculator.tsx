import React, { useState } from "react";
//import {evaluate} from "mathjs";
import "./Calculator.css";

const Calculator: React.FC = ()=>{
    const [input,setInput] = useState<string>("");
    const handleClick=(value:string):void =>{
        setInput((prev) => prev+value);
    }
    const handleClear = ():void =>{
        setInput("");
    }
    const handleCalculator = (): void => {
        try{
            setInput(eval(input).toString());
        }
        catch{
            setInput("error");
        }
    }
    return (
        <div className="calculator">
            <div className="display">
                {input || "0"}
            </div>
            <div className="buttons">
                <button onClick={handleClear}>C</button>
                <button onClick={()=>{handleClick("/")}}>/</button>
                <button onClick={()=>{handleClick("*")}}>*</button>
                <button onClick={()=>{handleClick("-")}}>-</button>
                <button onClick={()=>{handleClick("7")}}>7</button>
                <button onClick={()=>{handleClick("8")}}>8</button>
                <button onClick={()=>{handleClick("9")}}>9</button>
                <button onClick={()=>{handleClick("+")}}>+</button>
                <button onClick={()=>{handleClick("6")}}>6</button>
                <button onClick={()=>{handleClick("5")}}>5</button>
                <button onClick={()=>{handleClick("4")}}>4</button>
                <button onClick={()=>{handleClick("-")}}>-</button>
                <button onClick={()=>{handleClick("1")}}>1</button>
                <button onClick={()=>{handleClick("2")}}>2</button>
                <button onClick={()=>{handleClick("3")}}>3</button>
                <button onClick={()=>{handleCalculator()}}>=</button>
                <button onClick={()=>{handleClick(".")}}>.</button>
            </div>
        </div>

    )

}
export default Calculator;