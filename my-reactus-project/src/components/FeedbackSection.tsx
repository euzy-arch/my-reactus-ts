import {Button} from "./Button/Button.tsx";
import React, {useState, useRef} from "react";

export function FeedbackSection() {
    const myInput = useRef<HTMLInputElement>(null);
    const [show, setShow] = useState(false)
    const [form, setForm] = useState({
        name: '',
        reason: 'help'
    })

    function handleNameChange(event: React.ChangeEvent<HTMLInputElement>) {
        setForm(prev => ({ ...prev, name: event.target.value }));  // Обновляем только name, сохраняя reason
    }

    function handleReasonChange(event: React.ChangeEvent<HTMLSelectElement>) {
        setForm(prev => ({ ...prev, reason: event.target.value }));
    }

    function handleKeyDown(event: { key: string; }) {
        if (event.key === 'Enter') {
            setShow(true)
        }
    }
    return(
        <section>
            <h3>Обратная связь</h3>
            <form action="">
                <label htmlFor="name">Ваше имя </label>
                <input type="text"
                       id={'name'}
                       value={form.name}
                       onChange={handleNameChange}/>

                <label htmlFor="name"> Причина обращения </label>

                <select name="" id="reason" value={form.reason} onChange={handleReasonChange}>
                    <option value="error">Ошибка</option>
                    <option value="help">Нужна помощь</option>
                    <option value="suggest">Предложение</option>
                </select>
                <h3>
                    <Button handleClick={() => {}}>Отправить</Button>
                </h3>
            </form>
            <h3>
                Input:{show && myInput.current?.value}
                <input type="text" ref={myInput} onKeyDown={handleKeyDown}/>
            </h3>
        </section>
    )
}