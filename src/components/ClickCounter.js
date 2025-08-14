// 1. Click Counter
// Create a button that increases the count by 1 every time it’s clicked.
import { useState } from "react";
import {IMG_1} from "../utils/constants"

const ClickCounter = () =>{
    const [count , setCount] = useState(0);

    const handleClickDec = () =>{
        setCount(count-1);
    }

    const handleClickInc = () =>{
        setCount(count+1);
    }
    return(
        <>
        <div className="click_container">
            <img src= {IMG_1} alt="Shirt" width={150}/>
            <div className="button_con" >
            <button onClick={handleClickDec} >-</button>
            <p>{count}</p>
            <button onClick={handleClickInc}>+</button>
        </div>
        </div>
        </>
    )
}

export default ClickCounter;