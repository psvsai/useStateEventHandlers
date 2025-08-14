// 5. Show/Hide Paragraph
// Toggle the visibility of a paragraph 
// when a button is clicked.

// 8. Form with Two Inputs
// Make a form with "Name" and "Email". Show
//  both values below as the user types.

import { useState } from "react"

const LoginPage = () =>{

    const [userName ,setUsername] = useState('')
    const [email , setEmail] = useState('')
    const [password , setPassword] = useState('');
    const [showPassword , setShowPassword] = useState(false);

    const handleClick = (e) =>{
        e.preventDefault();
        setShowPassword(!showPassword)
    }

    return(
        <>
        <div>
            <form>
                <label>
            <input 
            type="text"
            placeholder="UserName"
            value={userName}
            onChange={(e) => setUsername(e.target.value)}
            />
            <input 
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            />
            <input
            type={showPassword ? "text":"password"}
            value={password}
            placeholder="password"
            onChange={(e)=>setPassword(e.target.value)}
            />
            <button type='button' onClick={handleClick}>Show</button>
            </label>
            </form>
            <p>Username : {userName}</p>
            <p>Email : {email}</p>
        </div>
        </>
    )
}

export default LoginPage