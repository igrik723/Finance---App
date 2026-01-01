import { ChevronDown, ChevronUp } from 'lucide-react';
import styles from './DropDownMenu.module.scss'
import { useState } from 'react';

interface DropDownMenu {
    title: string;
    onToggle: (isOpen: boolean) => void;
}

export function DropDownMenu({title, onToggle}: DropDownMenu) {
    const [isOpen, setIsOpen] = useState(false)

    const toggle = () => {
        setIsOpen((prev) => {
            const next = !prev
            onToggle(next)
            return next
        })
    }

    return (
        <div
            className={styles.dropDownMenu}
            onClick={toggle}
        >
            {title} {!isOpen ? <ChevronDown size={30}/> : <ChevronUp size={30}/>}
        </div>
    )
}