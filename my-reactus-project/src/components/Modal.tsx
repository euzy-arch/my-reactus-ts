import {createPortal} from "react-dom";
import React, {useRef, useEffect} from "react";

interface iProps {
    children: React.JSX.Element,
    open: boolean
}

export function Modal( {children, open}: iProps ) {
    const modalRoot = document.getElementById('modal');
    if (!modalRoot) {
        throw new Error('Modal root element with id "modal" not found in DOM');
    }

    const dialog = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if (!dialog.current) return;
            if (open) {
            dialog.current.showModal()
        } else {
            dialog.current.close()
        }
    }, [open])



    return createPortal (
        <dialog ref={dialog}>
            {children}
        </dialog>, modalRoot
    )
}