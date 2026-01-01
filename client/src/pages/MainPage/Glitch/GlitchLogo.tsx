import styles from './Glitch.module.scss'

function GlitchLogo() {
    return ( 
        <div className={styles.glitchContainer}>
                <span className={styles.glitch} data-text="Y-finance">Y-finance</span>
        </div>
     );
}

export default GlitchLogo;