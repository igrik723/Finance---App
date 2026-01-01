import {motion, useScroll} from 'framer-motion'
import AboutUs from './AboutUs/AboutUs'
import { Creators } from './Creators/Creators'
import Footer from './Footer/Footer'
import GlitchLogo from './Glitch/GlitchLogo'
import { Header } from './Header/Header'
import styles from  './MainPage.module.scss'
import { Reviews } from './Reviews/ReviewSlider/Reviews'
import { Services } from './Services/Services'
import { ProgressScroll } from '../../components/UI/progressScroll/ProgressScroll'


export function MainPage() {

    return (
        <>
            <ProgressScroll/>
            <div
                className={styles.mainPageContainer}
            >
                <Header />
                <GlitchLogo />
                <AboutUs />
                <Services />
                <Reviews />
                <Creators />
                <Footer/>
            </div>
        </>
    )
}