import React from 'react'
import { useState } from 'react'

function ChangeColor() {
    const [color, setColor] = useState ("black");

    const changeColor = () => {
        setColor(prev => prev === "black" ? "red" : "black");
    }

    return (
        <div>
            <h3 style={{color}}>Tiêu đề văn bản</h3>
            <button onClick={changeColor}>Thay đổi màu</button>
        </div>
    )
}

export default ChangeColor
