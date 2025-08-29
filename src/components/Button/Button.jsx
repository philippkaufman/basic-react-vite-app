import classes from './Button.module.css'

export default function Button({children, isActive, ...props}){

    return (
    <button
    {...props}
     className={isActive? `${classes.Button} ${classes.activeButton}`:classes.Button
    }
        >
        {children}
    </button>
        
)
}


