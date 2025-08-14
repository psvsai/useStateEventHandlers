import { useState } from "react";
import {LOGO_URL} from '../utils/constants'

// 4. Uppercase Converter
// Make an input field that updates state,
//  but always converts the value to uppercase
//   before storing.

const Header = () =>{
    const [inputs ,setInputs] = useState("");

    const handleinput = (e) =>{
        setInputs(e.target.value.toUpperCase());
    }

    return(
        <>
        <div className="header_con">
            <div>
                <img src={LOGO_URL} alt="Logo_URL" width={100}/>
                </div>       
                <div className="list">
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li>Menu</li>
                    </ul>
                    </div> 
                <div className="inputs">
                    Welcome,
                    <input
                    type="text"
                    placeholder="username"
                    value={inputs}
                    onChange={handleinput}
                    />
                    {inputs}
                </div>
        </div>
        </>
    )
}

export default Header;