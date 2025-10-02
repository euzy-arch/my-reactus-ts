import React, {type MouseEventHandler } from 'react';

export interface ButtonProps {
    children: React.ReactNode;
    handleClick: MouseEventHandler<HTMLButtonElement>;
}

export function Button({ children, handleClick }: ButtonProps): React.JSX.Element {
    return (
        <button className="" onClick={handleClick}>
            {children}
        </button>
    );
}
