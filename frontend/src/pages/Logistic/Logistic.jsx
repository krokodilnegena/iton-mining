
import './Logistic.css'

import UnderAsic from '../../widgets/UnderAsic/UnderAsic'

import DefaultHero from '../../widgets/DefaultHero/DefaultHero'
import CoolBtn from '../../shared/CoolBtn/CoolBtn'
import LogisticSlider from './ui/LogisticSlider'

import { useLanguage } from '../../context/LanguageContext'

import { Swiper, SwiperSlide } from "swiper/react"
import { FreeMode, Navigation, Thumbs } from 'swiper/modules'

import video from '../../assets/video/logistic.mp4'
import img1 from '../../assets/svg/rf_flag.svg'
import img2 from '../../assets/svg/bel_flag.svg'
import img3 from '../../assets/svg/tg_dialog2.svg'
import img4 from '../../assets/svg/tg_dialog2_ua.svg'

import slide1 from '../../assets/images/logistic_slider1.webp'
import slide2 from '../../assets/images/logistic_slider2.webp'
import slide3 from '../../assets/images/logistic_slider3.webp'
import slide4 from '../../assets/images/logistic_slider4.webp'

import "swiper/css"
import "swiper/css/free-mode"
import "swiper/css/navigation"
import "swiper/css/thumbs"

import { telegramChannelLink } from '../../conf'


const Logistic = () => {

    const { t, language } = useLanguage()

    const data = [
        {
            title: t('text321'),
            description: t('text322')
        },

        {
            title: t('text323'),
            description: t('text324')
        },

        {
            title: t('text325'),
            description: t('text326')
        }
    ]

    return (
        <section className="logistic-section">
            <DefaultHero 
            video={video} 
            title={t('text327')} 
            sub_title={t('text328')} 
            data={data}
            />

            <section className="logistic-section-big-text main-padding">
                <h1 className='font-size-1-4'>{t('text329')}</h1>
            </section>

            <section className="logistic-section-transport main-padding">

                <div className="logistic-section-transport-left">
                    <h1 className='font-size-1-2'>{t('text330')}</h1>
                </div>

                <div className="logistic-section-transport-right">

                    <div className="logistic-section-transport-right-container">

                        <h1 className='font-size-0-8'>{t('text331')}</h1>

                        <p className='font-size-0-5'>{t('text332')}</p>
                        
                        <div className="logistic-section-transport-right-item">

                            <div className="logistic-section-transport-right-item-top">
                                <h2 className='font-size-0-65'>{t('text333')}</h2>
                                <p></p>
                                <h2 className='font-size-0-65'>{t('text334')}</h2>
                            </div>
                            <div className="logistic-section-transport-right-item-middle">
                                <p className='font-size-0-56'>{t('text335')}</p>
                                <p className='font-size-0-56'>{t('text336')}</p>
                            </div>
                            <div className="logistic-section-transport-right-item-bottom">
                                <p className='font-size-0-56'>{t('text337')}</p>
                            </div>

                        </div>

                    </div>

                    <div className="logistic-section-transport-right-container">

                        <h1 className='font-size-0-8'>{t('text338')}</h1>

                        <p className='font-size-0-5'>{t('text339')}</p>
                        
                        <div className="logistic-section-transport-right-item">

                            <div className="logistic-section-transport-right-item-top">
                                <h2 className='font-size-0-65'>{t('text333')}</h2>
                                <p></p>
                                <h2 className='font-size-0-65'>{t('text334')}</h2>
                            </div>
                            <div className="logistic-section-transport-right-item-middle">
                                <p className='font-size-0-56'>{t('text340')}</p>
                                <p className='font-size-0-56'>{t('text336')}</p>
                            </div>
                            
                            <div className="logistic-section-transport-right-item-bottom">
                                <p>{t('text341')}</p>
                            </div>
                            

                        </div>

                    </div>

                </div>

            </section>

            <section className="logistic-section-tamojnya main-padding">
                
                <div className="logistic-section-tamojnya-item logistic-section-tamojnya-item-grid1">

                    <div className="logistic-section-tamojnya-item-left">
                        <h1 className='font-size-1-1'>{t('text342')} <br /> {t('text343')}</h1>
                        <p className='font-size-0-56'>{t('text344')} <br /> {t('text345')}</p>
                    </div>

                    <div className="logistic-section-tamojnya-item-right">

                        <div className="logistic-section-tamojnya-item-right-item">
                            <img src={img1} alt="" />
                            <h2 className='font-size-1'>{t('text346')}</h2>
                            <p className='font-size-0-56'>{t('text347')}</p>
                        </div>

                        <div className="logistic-section-tamojnya-item-right-item">
                            <img src={img2} alt="" />
                            <h2 className='font-size-1'>{t('text348')}</h2>
                            <p className='font-size-0-56'>{t('text349')}</p>
                        </div>

                    </div>

                </div>

                <div className="logistic-section-tamojnya-item logistic-section-tamojnya-item-grid2">

                    <div className="logistic-section-tamojnya-item-left">
                        <h1 className='font-size-1-1'>{t('text350')} <br /> {t('text351')}</h1>
                        <p className='font-size-0-56'>{t('text352')} <br /> {t('text353')}</p>
                    </div>

                    <div className="logistic-section-tamojnya-item-right">

                        <div className="logistic-section-tamojnya-item-right-text">
                            <h2 className='font-size-0-7'>{t('text354')}</h2>
                            <ul>
                                <li className='font-size-0-56'>{t('text355')}</li>
                                <li className='font-size-0-56'>{t('text356')}</li>
                            </ul>
                        </div>

                    </div>

                    <div className="logistic-section-tamojnya-item-last">

                        <div className="logistic-section-tamojnya-item-last-left">

                            <h1 className='font-size-0-8'>{t('text357')}</h1>
                            <p className='font-size-0-5'>{t('text358')} <br /><br />
                            {t('text359')}</p>
                            <CoolBtn link={telegramChannelLink} indicator={true} text={t('text360')}/>
                        </div>

                        <img src={language === 'ru' ? img3 : img4} alt="" />

                    </div>

                </div>

                <div className="logistic-section-tamojnya-slider">
                    <h1 className='logistic-section-tamojnya-slider-title font-size-1-7 title-font-family'>{t('text361')} <br /> {t('text362')}</h1>

                    <LogisticSlider />
                </div>

            </section>

            <UnderAsic />

        </section>
    )
}

export default Logistic