import { useState } from 'react';

const Exercise1 = () => {
    const [name, setName] = useState("Nguyễn Văn A");

    return (
        <div>
            <h3>Họ và tên: {name}</h3>
        </div>
    );
}

export default Exercise1;
