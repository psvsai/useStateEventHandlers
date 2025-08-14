import { useState } from "react"

const DropDown = () =>{

    const [selected,setSelected] = useState('')
    const handleClick = (e) =>{
        setSelected(e.target.value)
    }
    return(
        <>
        <div className="dropdown">
            <select>
                <option value={selected} onChange={handleClick}>---Select an item---</option>
                <option value="Shirt">Shirt</option>
                <option value="Shirt">T-shirt</option>
                <option value="Shirt">Jeans</option>
                <option value="Shirt">SweatShirts</option>
            </select>
        </div>
        {selected && <p> You Selected : {selected}</p>}
        </>
    )
}

export default DropDown