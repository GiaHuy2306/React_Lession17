import React from 'react';
import { useState } from 'react';

const CheckBox = () => {
    const [ hobbies, setHobbies] = useState<string[]>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
            if (e.target.checked) {
                setHobbies ([ ...hobbies, value]);
            }else {
                setHobbies(hobbies.filter(h => h !== value));
            }
    }
    return (
        <div>
        <p>Sở thích: [{hobbies.join(", ")}]</p>
        <label><input onChange={handleChange} type="checkbox" value="Đi chơi" />Đi chơi</label> <br />
        <label><input onChange={handleChange} type="checkbox" value="Code" />Code</label> <br />
        <label><input onChange={handleChange} type="checkbox" value="Bơi lội" />Bơi lội</label> <br />        
        <label><input onChange={handleChange} type="checkbox" value="Nhảy dây" />Nhảy dây</label> <br />   
        </div>
    );
}

export default CheckBox;
