import styles from './Footer.module.scss'
import tg from '../../../assets/images/tg.svg'
import vk2 from '../../../assets/images/vk2.svg'

export function Footer() {
    return ( 
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>
                <div className={styles.logo}>
                    Y
                </div>
                <div className={`${styles.info} ${styles.infoServices}`}>
                    <h4>Услуги</h4>
                    <a>Финансы</a>
                    <a>Образование</a>
                    <a>Консультации</a>
                </div>
                <div className={styles.info}>
                    <h4>О компании</h4>
                    <a>Акции</a>
                    <a>Политика</a>
                    <a>Филиалы</a>
                    <a>Партнеры</a>
                </div>
                <div className={styles.info}>
                    <h4>Контакты</h4>
                    <p className={styles.phone}>Телефон:</p>
                    <a>7 (123) 456-78-91</a>
                    <p className={styles.email}>Почта:</p>
                    <p>YFinanceSupport@gmail.com</p>
                </div>
                <div className={styles.info}>
                    <h4 className={styles.iconsTitle}>Социальные сети</h4>
                    <div className={styles.iconsContainer}>
                        <img className={styles.iconVk} src={vk2} alt='VK'/>
                        <img className={styles.iconTg} src={tg} alt='TG'/>
                    </div>  
                </div>
            </div>  
        </footer>
     );
}

export default Footer;