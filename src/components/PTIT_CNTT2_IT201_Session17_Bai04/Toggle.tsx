import { useState } from "react"

function Toggle() {
    const [status, setStatus] = useState(true);
    const toggle = () => {
        setStatus(!status);
    }
    return (
        <div>
        <button onClick={toggle}>
            {status ? "Ẩn văn bản" : "Hiện văn bản"}
        </button>
        {status && <p>Tiêu đề văn bản</p>}
        </div>
    )
}

export default Toggle
