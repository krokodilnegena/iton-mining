import './Guarantee.css'
import img from '../../assets/images/guarantee.png'

import DefaultLeasingHero from '../../widgets/DefaultLeasingHero/DefaultLeasingHero'
import TelegramPostForm from '../../widgets/TelegramPostForm/TelegramPostForm'

import { useLanguage } from '../../context/LanguageContext'

import logo1 from '../../assets/images/guarantee/bitmain.webp'
import logo2 from '../../assets/images/guarantee/microbt.webp'
import logo3 from '../../assets/images/guarantee/jasminer.webp'
import logo4 from '../../assets/images/guarantee/elphapex.webp'
import logo5 from '../../assets/images/guarantee/iceriver.webp'
import { use } from 'react'



const Guarantee = () => {

    const { t } = useLanguage()

    const description = [t('text479')]

    return (
        <section className="guarantee">
            <DefaultLeasingHero
            img={img}
            title={t('text480')}
            mini_text2={t('text481')}
            mini_text3={t('text482')}
            description={description}
            second_style
            />

            <div className="guarantee-links main-padding">
                <h1 className='title-font-family font-size-1-1'>{t('text483')}</h1>

                <div className="guarantee-links-content">

                    <a href='https://www.bitmain.com/' className="guarantee-links-content-item">
                        <img src={logo1} alt="" />

                        <svg viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.638061 16.364L15.6528 1.34932M15.6528 1.34932V15.5299M15.6528 1.34932H1.47221" stroke="#E2211F" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                    </a>

                    <a href='https://www.whatsminer.com/' className="guarantee-links-content-item">
                        <img src={logo2} alt="" />

                        <svg viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.638061 16.364L15.6528 1.34932M15.6528 1.34932V15.5299M15.6528 1.34932H1.47221" stroke="#E2211F" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                    </a>

                    <a href='https://www.jasminer.com/' className="guarantee-links-content-item">
                        <img src={logo3} alt="" />

                        <svg viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.638061 16.364L15.6528 1.34932M15.6528 1.34932V15.5299M15.6528 1.34932H1.47221" stroke="#E2211F" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                    </a>

                    <a href='https://www.elphapex.com/' className="guarantee-links-content-item">
                        <img src={logo4} alt="" />

                        <svg viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.638061 16.364L15.6528 1.34932M15.6528 1.34932V15.5299M15.6528 1.34932H1.47221" stroke="#E2211F" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                    </a>

                    <a href='https://www.iceriver.io/' className="guarantee-links-content-item">
                        <img src={logo5} alt="" />

                        <svg viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.638061 16.364L15.6528 1.34932M15.6528 1.34932V15.5299M15.6528 1.34932H1.47221" stroke="#E2211F" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
                        </svg>
                    </a>

                </div>
                
                <p className='font-size-0-56'>{t('text484')}</p>

            </div>

             <TelegramPostForm />

        </section>
    )
}

export default Guarantee