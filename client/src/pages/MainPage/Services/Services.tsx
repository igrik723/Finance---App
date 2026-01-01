import { ServiceCard } from "./ServiceCard/ServiceCard"
import styles from './ Services.module.scss'
import { GlitchTitle } from "../Glitch/GlitchTitle/GlitchTitle"
import { useInView } from "../../../hooks/useInView"

export function Services() {
    let servicesInfo = [
        { title: 'Менеджмент', description: 'Упрпавляйте и оптимизируйте расходы'},
        { title: 'Статистика', description: 'Ведем точный подсчет и помогаем сделать жизнь лучше'},
        { title: 'Анализ', description: 'Определяем на что тратите больше всего'},
        { title: 'Почему вам к нам?', description: 'Потому что мы в теме'},
    ]

    const {ref, isVisible} = useInView()

    return (
        <section
            id="services"
            ref={ref}
            className={`${styles.titleContainer} ${isVisible ? styles.visible : ''}`} 
        >
            <GlitchTitle className={styles.glitchTitle} title="Услуги"/>
            <div className={styles.servicesContainer}>
                {servicesInfo.map((service, index) => (
                    <ServiceCard
                        key={index}
                        title={service.title}
                        description={service.description} />
                ))}
            </div>
        </section>
    )
}