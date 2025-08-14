import { useState } from "react";

// 10. Like Button
// Make a button that toggles between "Like"
//  and "Unlike" when clicked.

const Paragraph = () =>{


    const [showData , setShowData] = useState(false);
    const [toggle , setToggle] = useState(false); 

    const handleClick = () =>{
        setShowData(!showData)
    }

    const handleClickTog = () =>{
        setToggle(!toggle)
    }
    return(
        <>
        <div className="para_con">
            {showData && <p>Hi,this ia a paragraph</p>}
            <button onClick={handleClick }>{showData ? "Hide" : "Show"}</button>
            <button onClick={handleClickTog}>{toggle ? "unLike" : "Like"}</button>
         </div>
        </>
    )
}

export default Paragraph