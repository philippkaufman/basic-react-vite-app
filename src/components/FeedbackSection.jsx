import Button from './Button/Button'
import { useState, useRef } from 'react'


const StateVsRef = () => {
    const input = useRef()
    const [show, setShow] = useState(false)

    const hadleKeyDown =(event)=>{
        if (event.key === 'Enter'){
            setShow(true)
        }
    }

    return(
         <div>
            <h3>Input Value: {show && input.current.value}</h3>
            <input
            ref={input}
            type="text"
            className='control'
            onKeyDown={hadleKeyDown}
            />
        </div>
    )
}


const FeedbackSection = () => {
    const[form, setForm] = useState({
        name: '',
        hasError: false,
        reason: 'help'
    })
    // const [name, setName] = useState('')
    // const [hasError, setHasError] = useState(false)
    // const [reason, setReason] = useState('help')

    const hadleNameChange =(event) =>{
        // setName(event.target.value)
        // setHasError(event.target.value.trim().length === 0)
        setForm(prev =>({
            ...prev,
            name: event.target.value,
            hasError: event.target.value.trim().length === 0,
        }))
    }

    return(
        <section>
            <h3>Обратная связь</h3>

        <form style={{marginBottom: '1rem'}}>
                <label htmlFor="name">Ваше имя</label>
                <input 
                type="text" 
                id="name" 
                className="control" 
                value={form.name} 
                style = {{
                    border: form.hasError ? '1px solid red' : null,
                }}
                onChange={hadleNameChange}/>

                <label htmlFor="reason">Причина обращения</label>
                <select id="reason" className="control" value={form.reason} onChange={event => setForm(prev => ({...prev, reason: event.target.value}))}>
                    <option value="error">Ошибка</option>
                    <option value="help">Нужна поомщь</option>
                    <option value="suggest">Предложение</option>
                </select>

                <pre>
                    {/* Name: {form.name}
                    <br />
                    Reason: {form.reason} */}
                </pre>

                <Button disabled={form.hasError} isActive={!form.hasError}>Отправить</Button>
            </form>
            <StateVsRef />
        </section>
    )
}
export default FeedbackSection;