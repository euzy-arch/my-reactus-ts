import {Button} from "./Button/Button.tsx";
import type {ReactNode} from "react";
interface iTabContent {
    tabContent: ReactNode,
    handleClick: (word: string) => void
}
export function DifferencesSection({ tabContent, handleClick}: iTabContent) {
    return (
        <section>
            <h3>Чем мы отличаемся от других</h3>
            <Button handleClick={() => handleClick('way')}>Подход</Button>
            <Button handleClick={() => handleClick('easy')}>Доступность</Button>
            <Button handleClick={() => handleClick('program')}>Концентрация</Button>
            { tabContent }
        </section>
    )
}