import {Button} from "./Button/Button.tsx";
import {Modal} from "./Modal.tsx";
import {useEffect, useState, useCallback} from "react";

export function EffectSection() {
    const [modal, setModal] = useState(false)
    const [loading, setLoading] = useState(false)
    const [users, setUsers] = useState<iUser[]>([])

    const fetchUsers = useCallback(async () => {
            setLoading(true)
            const response = await fetch('https://jsonplaceholder.typicode.com/users')
            const users = await response.json()
            setUsers(users)
            setLoading(false)
    }, [])

    interface iUser {
        id: number;
        name: string;
    }

    function openModal() {
        setModal(true)
    }

    useEffect(() => {
        fetchUsers()
    }, [fetchUsers])
    return(
        <section>
            <h3>Effects</h3>
            <Button handleClick={openModal}>Открыть информацию</Button>

            <Modal open={modal}>
                <>
                    <h3>Hello modal</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos
                        ea earum iusto laborum laudantium, mollitia, neque nesciunt nihil
                        nisi omnis possimus quam rem similique, velit voluptatum. Magni perferendis praesentium sit.</p>
                    <Button handleClick={() => setModal(false)}>Close modal</Button>
                </>
            </Modal>

            {loading && <p>Loading...</p>}
            {!loading && <ul> {users.map(user => <li key={user?.id}>{user?.name}</li>)}</ul>}
        </section>
    )
}