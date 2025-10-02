import logo from '../assets/react.svg'
import {useState} from "react";
const now: Date = new Date()

export function Header() {
    const [dateNow, setDateNow] = useState(now.toLocaleString())

    setInterval(() => setDateNow(new Date().toLocaleString()), 1000)

    return (
        <header>
            <img src={logo} alt=""/>
            <h3>Result Uni</h3>
            <span>Время сейчас: { dateNow }</span>
        </header>
    )
}