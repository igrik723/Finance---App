import styles from './AboutUs.module.scss';
import financeImage from '../../../assets/images/accounting-concept-illustration_114360-31256.avif'
import { GlitchTitle } from '../Glitch/GlitchTitle/GlitchTitle';
import { useInView } from '../../../hooks/useInView';

function AboutUs() {
    const { ref, isVisible } = useInView()
    
    return (
        <section id='aboutUs' className={`${styles.titleContainer} ${isVisible ? styles.visible : ''}`} ref={ref}>
            <GlitchTitle className={`${styles.glitchTitle} `} title='О нас' />
            <div className={styles.aboutUsContainer}>
                <div className={styles.contentContainer}>
                    <div className={styles.textContainer}>
                        <div className={styles.text}>
                            <p>
                                Мы — команда, создающая современное решение для управления личными финансами.
                            </p>
                            <p>
                                Сервис позволяет легко и наглядно отслеживать расходы,  анализировать свои финансовые привычки и достигать поставленных целей. 
                            </p>
                            <p>
                                Мы верим, что финансовая грамотность начинается с осознанности. Поэтому делаем всё, чтобы учёт расходов стал простым.
                            </p>
                        </div>
                    </div>
                
                    <div className={styles.imageContainer}>
                        <img className={styles.img} src={financeImage} alt="Финсы изображение" />
                    </div>
                </div>
            </div>
            
            </section>
    );
}

export default AboutUs;