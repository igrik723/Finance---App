import { Quote, User } from 'lucide-react';
import styles from './ReviewCard.module.scss'

interface ReviewCardProps {
    name: string;
    info: string;
}

export function ReviewCard({ name, info }: ReviewCardProps) {
    
    return (
        <div className={styles.reviewCardContainer}>
            <div className={styles.cardContainer}>
                <div className={styles.titleContainer}>
                    <User size={50}/>
                    <h2 className={styles.title}>{name}</h2>
                </div>

                <div className={styles.infoContainer}>
                    <Quote className={styles.icon}/>
                    <p className={styles.info}>{info}</p>
                </div>
            </div>
        </div>
        
    )
}