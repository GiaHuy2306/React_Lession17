import React from 'react';
import { useState } from 'react';

const CountText = () => {
    const [text, setText] = useState("");

    const countText = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
    }
    return (
        <div>
            <input type="text" value={text} onChange={countText}/>
            <p>Số kí tự: {text.length}</p>
        </div>
    );
}

export default CountText;
