import './Reviews.css'
import { useState, useEffect } from 'react'
import { ReviewList, ReviewCount } from '../../../../api/shopApi'
import img from '../../../../assets/svg/logo-dark.svg'
import { Swiper, SwiperSlide } from "swiper/react"
import { FreeMode, Navigation, Thumbs } from 'swiper/modules'
import Stars from '../../../../shared/Stars/Stars'

import { useLanguage } from '../../../../context/LanguageContext'

import "swiper/css"
import "swiper/css/free-mode"
import "swiper/css/navigation"
import "swiper/css/thumbs"


const Reviews = () => {
    const { t } = useLanguage()
    const [reviews, setReviews] = useState([])
    const [reviewsCount, setReviewsCount] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [thumbsSwiper, setThumbsSwiper] = useState(null)

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await ReviewList()
                const count = await ReviewCount()
                setReviewsCount(count)
                setReviews(result)
            } catch (e) {
                setError(e.message)
                console.log(e)
            } finally {
                setLoading(false)
            }
        }

        loadData()
        
    }, [])

    if (loading) return <p>{t('text292')}</p>
    if (error) return <p>{t('text318')}</p>

    return(
        <section className="asic-detail-reviews-section main-padding">

            <div className="asic-detail-reviews-section-container">

                <h1 className='asic-detail-reviews-section-container-title'>{t('text319')}</h1>
                <img src={img} alt="" />
                <div className="asic-detail-reviews-section-container-raiting">
                    <h1>{reviewsCount.avg_rating} <span>{reviewsCount.reviews_count} {t('text320')}</span></h1>
                </div>

                <div className="asic-detail-reviews-section-container-slider">
                    <Swiper
                        spaceBetween={20}
                        navigation={false}
                        thumbs={{ swiper: thumbsSwiper }}
                        modules={[Navigation, Thumbs]}
                        slidesPerView={1}
                        breakpoints={{
                            350: {
                                slidesPerView: 1,
                                spaceBetween: 12,
                            },
                            480: {
                                slidesPerView: 1.5,
                                spaceBetween: 12,
                            },
                            768: {
                                slidesPerView: 2,
                                spaceBetween: 16,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },
                            1600: {
                                slidesPerView: 3.8,
                                spaceBetween: 20,
                            },
                        }}
                        className="asic-detail-reviews-section-container-slider-asic-gallery-main"
                    >
                        {reviews.map((review) => (
                            <SwiperSlide key={review.id}>
                                <div className="asic-detail-reviews-section-container-slider-asic-item">
                                    <p className='asic-detail-reviews-section-container-slider-asic-item-author'>{review.author}</p>
                                    <p>{review.date}</p>
                                    <Stars rating={review.rating} />
                                    <span>{review.text}</span>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

            </div>

        </section>
    )
}

export default Reviews