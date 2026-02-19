import { useEffect, useMemo, useState } from "react";
import { Button } from "@mui/material";
import "./LearningHooks.css"


function sortMyArray(arr: number[]) {
    checkRender("sortMyArray");
    return arr.sort()
}

export default function LearningHooks() {
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);
    const [myArray] = useState([5, 4, 1, 2]);

    checkRender("-");

    const sortedArray = sortMyArray(myArray);
    console.log(sortedArray);

    const updatedCounter = useMemo(() => {
        checkRender("USE MEMO " + count1);
        return count1 * 4;
    }, [count1])

    useEffect(() => {
        checkRender("update counter 2: " + count2);
    }, [count2]);

    const reset = () => {
        setCount2(0);
        setCount1(0);
        checkRender("USE CALLBACK")
    }

    const checking = (a: number) => {
        console.log("CHECKING CALLED")
        return a >= 3;
    }

    if (checking(count1) && checking(count2)) {
        reset();
    }

    return <div className="main">
        <h1>Learning Hooks</h1>
        <div className="buttons">
            <Button variant="contained" onClick={() => setCount1(count1 + 1)}>{count1}</Button>
            <Button variant="contained" onClick={() => setCount2(count2 + 1)}>{count2}</Button>
        </div>
        <Button variant="contained" onClick={reset}>Reset Button</Button>
        <span>counter * 4 = {updatedCounter}</span>
    </div>
}

function checkRender(label: string) {
    console.log("rendering", Math.floor(Math.random() * 50) + 1, label);
}