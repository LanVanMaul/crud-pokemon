import { useSate, useState } from "react";


const Counter = () => {

    const [number, setNumber] = useState(0);

    const increase = () => {
        setNumber(number + 1);
    }

    const substract = () => {
        setNumber(number - 1);
    }

    const restart = () => {
        setNumber(0);
    }


    return (
        <>
        <button onClick={increase}>Increase</button>
        <h1>{ number }</h1>
        <button onClick={substract}>Substract</button>
        <button onClick={restart}>Restart counter</button>
        </>
    );
};

export default Counter;