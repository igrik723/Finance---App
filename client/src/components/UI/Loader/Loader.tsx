import {Loader as LoaderIcon } from "lucide-react"
import styles from './Loader.module.scss'

export const Loader = () => {
    return (
        <div className={styles.wrapper}>
            <LoaderIcon className={styles.animate}/>
        </div>
    )
}