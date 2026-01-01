import styles from './Creators.module.scss'
import avatar from '../../../assets/images/avatar.png'
import tg from '../../../assets/images/tg.svg'
import git from '../../../assets/images/git.svg'
import { MoveUpRight } from 'lucide-react'
import { GlitchTitle } from '../Glitch/GlitchTitle/GlitchTitle'
import { useInView } from '../../../hooks/useInView'

export function Creators() {
    const {ref, isVisible} = useInView()

    return (
        <section
            id='creators'
            ref={ref}
            className={`${styles.titleContainer} ${isVisible? styles.visible : ''}`}
        >
            <GlitchTitle className={styles.glitchTitle}title='Создатель' />
            <div className={styles.creatorsContainer}>
                <div className={styles.quoteContainer}>
                    <blockquote className={styles.quote}> “Не тратьте деньги, оставшиеся после расходов — сначала откладывайте, а потом тратьте остальное.”</blockquote>
                    <cite>— Уоррен Баффет</cite>
                </div>

                <div className={styles.infoContainer}>
                    <img className={styles.avatar} src={avatar} />
                    <div>
                        <h3 className={styles.title}>Frontend/Backend разработчик</h3>
                        <a className={styles.socialLink} href='https://t.me/Igrik_ya' target='_blank' rel="noopener noreferrer" aria-label='Telegram'>
                            <img className={styles.icon} src={tg} alt='Telegram' />
                            <span>Telegram</span>
                            <MoveUpRight size={20}/>
                        </a>
                        <a className={styles.socialLink}href='https://github.com/igrik723?tab=repositories' target='_blank' rel="noopener noreferrer" aria-label='GitHub'>
                            <img className={styles.icon} src={git} alt='GitHub' />
                            <span>GitHub</span>
                            <MoveUpRight size={20}/>
                        </a>
                    </div>  
                </div>
                
            </div>
        </section>
        
    )
}