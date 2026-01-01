import styles from './Heading.module.scss'

interface IHeading {
    title: string
}

export function Heading({ title}: IHeading) {

    return (
        <div className={styles.Heading}>
            <h1 className={styles.title}>{title}</h1>
            <div className={styles.border}/>
        </div>
    )
}