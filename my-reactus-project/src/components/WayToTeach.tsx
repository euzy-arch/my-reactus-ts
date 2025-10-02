import * as React from "react";
import type { WAYSSCHEMA } from '../data';


export function WayToTeach(props: WAYSSCHEMA): React.JSX.Element {
    return (<li>
        <p>
            <strong> {props.title} </strong> {props.description}

        </p>
    </li>)
}