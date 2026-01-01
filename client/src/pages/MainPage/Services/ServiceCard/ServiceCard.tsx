import styles from './ServiceCard.module.scss'

interface ServiceCardProps {
    title: string,
    description: string
}

export function ServiceCard({title, description}: ServiceCardProps) {

    return (
        <div className={styles.cardContainer}>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.description}>{description}</p>
        </div>
    )
}