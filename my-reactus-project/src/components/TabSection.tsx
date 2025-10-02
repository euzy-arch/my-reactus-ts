import {Button} from "./Button/Button.tsx";
interface TabSectionProps {
    onChange: (tab: string) => void;
}
export function TabSection({ onChange }: TabSectionProps) {
    return (
        <section>
            <Button handleClick={() => onChange('main')}>Главная</Button>
            <Button handleClick={() => onChange('feedback')}>Обратная связь</Button>
            <Button handleClick={() => onChange('effect')}>Effect</Button>
        </section>
    )
}