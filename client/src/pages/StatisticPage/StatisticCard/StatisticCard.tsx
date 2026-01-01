import { memo, useRef, useState } from 'react'
import styles from './StatisticCard.module.scss'

export interface StatisticCardProps {
    title: string,
    data: string,
    categories: { category: string, total: number }[] | null,
    expanded: boolean | null,
    onClick: () => void
}

export const StatisticCard = memo(function StatisticCard({ title, data, categories, expanded, onClick }: StatisticCardProps) {
    const contentRef = useRef<HTMLDivElement>(null)

    return (
        <div
            className={`${styles.statisticCard} ${expanded ? styles.expanded : ''}`}
            onClick={onClick}
        >
            <h4>{title}</h4>
            <p>{data}</p>

            <div
                ref={contentRef}
                data-title={title} 
                className={styles.categoryWrapper}
                style={{
                    height: expanded ? `${contentRef.current?.scrollHeight}px` : '0px'
                }}
            >
                <div className={styles.categoryInfo}>
                        Доп инфа:
                    {categories?.map((category) => (
                        <div
                            key={category.category}
                            className={styles.categoryInfoItem}>
                            {category.category}: {category.total}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
})