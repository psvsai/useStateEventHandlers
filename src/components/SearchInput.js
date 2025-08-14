import { useState } from "react";



const SearchInput = () =>{
    const [data ,setData] = useState("");
    const [fixed , setFixed] = useState();

    const handleClickOK = () =>{
        setFixed("");
    } 

    return(
        <>
        <div className="search_con">
            <input type="text"
            placeholder="Search"
            value={data}
            onChange={(e) => setData(e.target.value)}
            />
            <button onClick={handleClickOK}>Search</button>
            <p>{fixed}</p>
            <p>{data}</p>
        </div>
        </>
    )
}

export default SearchInput;