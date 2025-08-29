import Button from "./Button/Button";
import Modal from "./Modal/modal";
import { useEffect, useState } from "react";
import useInput from "../hooks/useinput";

const EffectSection =()=>{
    const input = useInput()
    const [modal, setModal] = useState(false)
    const [loading, setLoading] = useState(false)
    const [users, setUsers] = useState([])


    useEffect(()=>{
    const fetchUsers = async() => {
        setLoading(true)
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const users = await response.json()
        setUsers(users)
        setLoading(false)
    }

        fetchUsers()
    }, [])

    return(
        <section>
            <h3>Effects</h3>

            <Button style={{marginBottom: '1rem'}} onClick={()=> setModal(true)}>Открыть информацию</Button>

            <Modal open={modal}>
                <h3>Hellloo from modal</h3>
                <p>
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                    Sint, in facere eligendi aut blanditiis at maiores aspernatur enim,
                    dolores doloremque quos modi totam. Aperiam animi neque hic, quasi mollitia error!
                </p>
                <Button onClick={()=>{setModal(false)}}>Close modal</Button>
            </Modal>

            {loading && <p>Loading...</p>}
            {!loading &&
                <>
                <input type="text" className="control" value={input.value} onChange={input.onChange}/>
                <h6>{input.value}</h6>
                    <ul>
                        {users
                        .filter((user) => user.name.toLowerCase().includes(input.value.toLowerCase())
                        )
                        .map(user => <li key={user.id}>{user.name}</li>)}
                    </ul>
                </>
            }
        </section>
    )
}
export default EffectSection;