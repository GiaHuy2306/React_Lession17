import React from "react"; 
import { useState } from 'react';

function Form () {
    const [ input, setInput] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput (e.target.value)
    }
    return (
        <div>
            <input onChange={handleChange} type="text" value={input} placeholder='Nhập nội dung'/>
            <p>{input}</p>            
        </div>
    );
}

export default Form;
