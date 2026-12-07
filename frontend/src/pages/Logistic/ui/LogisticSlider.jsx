import './LogisticSlider.css'

import "swiper/css"
import "swiper/css/free-mode"
import "swiper/css/navigation"
import "swiper/css/thumbs"

import { Swiper, SwiperSlide } from "swiper/react"
import { FreeMode, Navigation, Thumbs } from 'swiper/modules'

import { useLanguage } from '../../../context/LanguageContext'

import slide1 from '../../../assets/images/logistic_slider1.webp'
import slide2 from '../../../assets/images/logistic_slider2.webp'
import slide3 from '../../../assets/images/logistic_slider3.webp'
import slide4 from '../../../assets/images/logistic_slider4.webp'

const LogisticSlider = () => {
    const { t } = useLanguage()

    return (
        <div className="logistic-section-tamojnya-slider-container">
                                
            <Swiper
            spaceBetween={20}
            navigation={false}
            modules={[Navigation, Thumbs]}
            slidesPerView={1.2}
            breakpoints={{
                            350: {
                                slidesPerView: 1.2,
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
                                slidesPerView: 4.2,
                                spaceBetween: 20,
                            },
                        }}
            >
                <SwiperSlide>
                    <div className="logistic-section-tamojnya-slider-container-item-photo">
                        <img src={slide1} alt="" />
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="logistic-section-tamojnya-slider-container-item-text">
                        <h1 className='font-size-2-5 title-font-family'>2024</h1>
                        <p className='font-size-0-56'>{t('text363')}<br /><br />{t('text364')}</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="logistic-section-tamojnya-slider-container-item-photo">
                        <img src={slide2} alt="" />
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="logistic-section-tamojnya-slider-container-item-text">
                        <h1 className='font-size-2-5 title-font-family'>2025</h1>
                        <p>{t('text365')}<br /><br />{t('text366')}</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="logistic-section-tamojnya-slider-container-item-photo">
                        <img src={slide3} alt="" />
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="logistic-section-tamojnya-slider-container-item-text">
                        <h1 className='font-size-2-5 title-font-family'>2026</h1>
                        <p>{t('text367')}<br /><br />{t('text368')}</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="logistic-section-tamojnya-slider-container-item-photo">
                        <img src={slide4} alt="" />
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="logistic-section-tamojnya-slider-container-item-text">
                        <h1 className='font-size-2-5 title-font-family'>2027</h1>
                        <p>{t('text369')}<br /><br />{t('text370')}</p>
                    </div>
                </SwiperSlide>
            </Swiper>

        </div>
    )
}

export default LogisticSlider