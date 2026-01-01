import styles from './GlitchTitle.module.scss'

interface GlitchTitleProps {
    className: string
    title: string
}

export function GlitchTitle({title, className}: GlitchTitleProps) {

    return (
        <h4 className={`${styles.glitchTitle} ${className}`} data-text={title}>{title}</h4>
    )
}