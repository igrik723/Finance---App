import { useState } from 'react';
import styles from './Header.module.scss'
import { Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Header() { 
    let [isOpen, setIsOpen] = useState(false)
    const navigate = useNavigate()

    const navBarItems = [
        { title: 'О нас', link: '#aboutUs' },
        { title: 'Услуги', link: '#services' },
        { title: 'Отзывы', link: '#reviews' },
        { title: 'Создатели', link: '#creators'}
    ]

    return ( 
        <header className={styles.headerContainer}>
            <div className={styles.logo}>Y</div>
            <div className={styles.navBar}>
                {navBarItems.map((item, index) => (
                    <nav>
                        <a href={item.link} className={styles.navItem} key={index}>{item.title}</a>
                    </nav>    
                ))}
            </div>
            <button onClick={() => navigate('/auth')} className={styles.btn}>Войти</button>
            
            {!isOpen && (
                <div className={styles.burger} onClick={() => setIsOpen(!isOpen)}>
                    <Menu size={50} color='white'/>
                </div>
            )}
            
            <div className={`${styles.mobileMenu } ${isOpen ? styles.open : ''}` }>
                <X
                    className={styles.closeMark}
                    size={40} color='white'
                    onClick={() => setIsOpen(false)}
                />
                {navBarItems.map((item, index) => (
                    <a
                        href={item.link}
                        key={index}
                        className={styles.mobileNavItem}
                        onClick={() => setIsOpen(false)}
                    > 
                        {item.title}
                    </a>
                ))}
            </div>
        </header>
     );
}
