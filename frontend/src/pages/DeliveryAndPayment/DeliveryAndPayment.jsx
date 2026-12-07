import './DeliveryAndPayment.css'
import DefaultLeasingHero from '../../widgets/DefaultLeasingHero/DefaultLeasingHero'
import TelegramPostForm from '../../widgets/TelegramPostForm/TelegramPostForm'

import { useLanguage } from '../../context/LanguageContext'

import { siteName } from '../../conf'

import svg1 from '../../assets/svg/cash.svg'
import svg2 from '../../assets/svg/visa.svg'
import svg3 from '../../assets/svg/mastercard.svg'
import svg4 from '../../assets/svg/usdt.svg'
import img from '../../assets/images/payment_1.webp'
import video from '../../assets/images/payment_2.mp4'


import { telegramChannelLink } from '../../conf'

const DeliveryAndPayment = () => {

    const { t } = useLanguage()

    const description = [
        t('text485'),
        t('text486'),
    ]

    return (
        <section className="delivery-and-payment">
            <DefaultLeasingHero 
            title={t('text487')} 
            mini_text1={t('text488')} 
            mini_text2={t('text489')} 
            mini_text3={t('text490')} 
            second_style
            description={description}
            />

            <div className="delivery-and-payment-content main-padding">

                <div className="delivery-and-payment-content-pay">

                    <div className="delivery-and-payment-content-pay-left">
                        <h1 className='title-font-family font-size-1'>{t('text491')}</h1>
                    </div>

                    <div className="delivery-and-payment-content-pay-right">

                        <div className="delivery-and-payment-content-pay-right-item">
                            <h2 className='title-font-family font-size-0-6'>{t('text492')}</h2>
                            <div className="delivery-and-payment-content-pay-right-itemimages">
                                <img src={svg1} alt="" />
                                <img src={svg2} alt="" />
                                <img src={svg3} alt="" />
                                <img src={svg4} alt="" />
                            </div>
                        </div>

                        <div className="delivery-and-payment-content-pay-right-item">
                            <h2 className='title-font-family font-size-0-6'>{t('text493')}</h2>
                            <div className="delivery-and-payment-content-pay-right-itemimages">
                                <p className='description-title-font-family font-size-0-56'>{t('text494')} {siteName}.</p>
                            </div>
                        </div>

                        <div className="delivery-and-payment-content-pay-right-item">
                            <h2 className='title-font-family font-size-0-6'>{t('text495')}</h2>
                            <div className="delivery-and-payment-content-pay-right-itemimages">
                                <p className='description-title-font-family font-size-0-56'>{t('text496')}</p>
                            </div>
                        </div>

                        <div className="delivery-and-payment-content-pay-right-item">
                            <h2 className='title-font-family font-size-0-6'>{t('text497')}</h2>
                            <div className="delivery-and-payment-content-pay-right-itemimages">
                                <p className='description-title-font-family font-size-0-56'>{t('text498')}</p>
                            </div>
                        </div>

                    </div>

                    <div className="delivery-and-payment-content-pay-left delivery-and-payment-content-pay-left-mobile-margin">
                        <h1 className='title-font-family font-size-1'>{t('text499')}</h1>
                    </div>

                    <div className="delivery-and-payment-content-pay-right">
                        <p className='description-title-font-family font-size-0-56'>
                            {t('text500')}
                        </p>
                        <p className='description-title-font-family font-size-0-56'>
                            {t('text501')}
                        </p>
                    </div>

                </div>

            </div>

            <div className="delivery-and-payment-video main-padding">

                <div className="delivery-and-payment-video-item">
                    <img src={img} alt="" />
                </div>

                <div className="delivery-and-payment-video-item">
                    <video loop autoPlay muted>
                    <source src={video} type="video/mp4"></source>
                    </video>
                </div>
        
            </div>

            <TelegramPostForm />

        </section>
    )
}

export default DeliveryAndPayment