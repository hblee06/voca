import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch"

export default function CreareWord() {
    const days = useFetch("http://localhost:3001/days")
    const navigate = useNavigate();

    function onSubmit(e) {
        e.preventDefault();

        fetch(`http://localhost:3001/words/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                day: Number(dayRef.current.value),
                jpn: jpnRef.current.value,
                kor: korRef.current.value,
                isDone: false
            })
        }).then(res => {
            if (res.ok) {
                alert("単語が追加しました。")
                navigate(`/day/${Number(dayRef.current.value)}`)
            }
        })
    }

    const jpnRef = useRef(null)
    const korRef = useRef(null)
    const dayRef = useRef(null)

    return (
        <form onSubmit={onSubmit}>
            <div className="input_area">
                <label>jpn</label>
                <input type="text" placeholder="パソコン" ref={jpnRef}/>
            </div>
            <div className="input_area">
                <label>kor</label>
                <input type="text" placeholder="컴퓨터" ref={korRef}/>
            </div>
            <div className="input_area">
                <label>Day</label>
                <select ref={dayRef}>
                    {days.map(day => (
                        <option key={day.id} value={day.day}>{day.day}
                        </option>
                    ))}
                </select>
            </div>
            <button>追加</button>
        </form>
    )
}