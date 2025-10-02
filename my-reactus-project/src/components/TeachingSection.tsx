import {ways as data} from "../data.js";
import {WayToTeach} from "./WayToTeach.js";

export function TeachingSection( ) {
    return (
        <section>
            <h3>Наш подход к обучению </h3>
            <ul>
                {data.map(way => <WayToTeach key={way.title} {...way}/>)}
            </ul>
        </section>
    )
}