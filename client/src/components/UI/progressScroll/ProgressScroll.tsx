import { motion, useScroll } from 'framer-motion'
import styles from './progressScroll.module.scss'

export function ProgressScroll() {
    const {scrollYProgress} = useScroll()

    return (
        <motion.div style={{
            scaleY: scrollYProgress,
            transformOrigin: 'top',
        }}
        className={styles.progressScroll}
        />
    )
}