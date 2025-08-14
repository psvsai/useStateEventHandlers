import { useState } from 'react';
import ReactDOM from 'react-dom/client';
import Header from './Header';
import ClickCounter from './ClickCounter';
import SearchInput from './SearchInput';
import LoginPage from './LoginPage';
import Paragraph from './Paragraph';
import DropDown from './DropDown';


// 9. Background Color Changer
// Make a dropdown with colors (red, blue, green).
// When the user selects a color, change the
//  background color of a <div>.

const App = () =>{

    const [colors ,setcolors] = useState('');

    const handleClick = (e) =>{
        setcolors(e.target.value);
    }
    return(
        <>
        <div className={`container ${colors ? `bg-${colors}` : ''}`}>
                <select value={colors} onChange={handleClick}>
                    <option value="red">Red</option>
                    <option value="blue" >Blue</option>
                    <option value="green" >Green</option>
                </select>
        <LoginPage/>
        <Header/>
        <SearchInput/>
        <ClickCounter/>
        <Paragraph/>
        <DropDown/>
         </div>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>)