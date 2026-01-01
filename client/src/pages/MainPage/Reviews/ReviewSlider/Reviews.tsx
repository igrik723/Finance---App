import styles from './Reviews.module.scss'
import { ReviewCard } from '../ReviewCard/ReviewCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Navigation, Pagination } from 'swiper/modules';
// @ts-ignore
import 'swiper/css';
// @ts-ignore
import 'swiper/css/navigation';
// @ts-ignore
import 'swiper/css/pagination';
import { useState } from 'react';
import { GlitchTitle } from '../../Glitch/GlitchTitle/GlitchTitle';
import { useInView } from '../../../../hooks/useInView';

interface review {
    name: string,
    info: string
}

export function Reviews() {
    const [selectedReview, setSelectedReview] = useState<null|review>(null)

    const reviewsInfo: review[] = [
        { name: 'Artem', info: 'Отличное приложение' },
        { name: 'Elena', info: 'Пользоваться одно удовольствие' },
        { name: 'Ivan', info: 'Интерфейс очень удобный' },
        { name: 'Olga', info: 'Быстро, просто и эффективно' },
        { name: 'Nikita', info: 'Рекомендую друзьям' },
        { name: 'Anna', info: 'Все работает стабильно' },
        { name: 'Sergey', info: 'Поддержка на высоте' },
        { name: 'Daria', info: 'Лучшее, что я пробовал' },
        { name: 'Maks', info: 'Очень доволен результатом' },
        { name: 'Sofia', info: 'Все, как я и ожидала' }
    ]

    const {ref, isVisible} = useInView()
    
    return (
        <section
            id='reviews'
            ref={ref}
            className={`${styles.titleContainer} ${isVisible ? styles.visible : ''}`}
        >
                <GlitchTitle className={styles.absoluteGlitchTitle} title='Отзывы' />

                <div className={styles.sliderContainer}>
                

                    <div className={styles.cardsContainer}>
                        <Swiper
                            modules={[Navigation, Pagination, Autoplay]}
                            spaceBetween={20}
                            slidesPerView={2.5}
                            navigation
                            pagination={{ clickable: true }}
                            loop={true}
                            autoplay={{
                                delay: 2000,
                                disableOnInteraction: false,
                            }}
                        >
                            {reviewsInfo.map((review, index) => (
                                <SwiperSlide key={index}>
                                    <div onClick={() => setSelectedReview(review)}>
                                        <ReviewCard name={review.name} info={review.info} />
                                    </div>  
                                </SwiperSlide>
                            ))}
                        </Swiper>     
                    </div>
                    
                    {selectedReview && (
                        <div className={styles.modalOverlay} onClick={() => setSelectedReview(null)}>
                            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                                <ReviewCard name={selectedReview.name} info={selectedReview.info}/>
                            </div>
                        </div>
                    )}
                </div>
        </section>
        
    )
}