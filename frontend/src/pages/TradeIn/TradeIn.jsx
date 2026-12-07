import './TradeIn.css'
import DefaultLeasingHero from '../../widgets/DefaultLeasingHero/DefaultLeasingHero'

import img from '../../assets/images/payment_1.webp'

import svg1 from '../../assets/svg/leasing_svg_1.svg'
import svg2 from '../../assets/svg/leasing_svg_2.svg'
import svg3 from '../../assets/svg/leasing_svg_3.svg'
import svg4 from '../../assets/svg/leasing_svg_4.svg'
import svg5 from '../../assets/svg/leasing_svg_5.svg'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

import { useLanguage } from '../../context/LanguageContext'

import { telegramChannelLink } from '../../conf'


gsap.registerPlugin(ScrollTrigger);


const TradeIn = () => {

    const { t } = useLanguage()

    const description = [
        t('text508'), t('text509'), t('text510'), 
        t('text511'), t('text512'), t('text513'), 
    ]

    const sectionRef = useRef(null);
    const titleRef = useRef(null);

    const getIndex = () => {
        return window.innerHeight / 100 + window.innerWidth / 100;
    };

    {/*
    useLayoutEffect(() => {

        const ctx = gsap.context(() => {

            ScrollTrigger.create({
                trigger: ".leasing-section-content1-grid-triger",

                start: () => {
                    const offset = getIndex() * 5;

                    return `top ${offset}px`;
                },

                end: () => {
                    const offset = getIndex() * 5;
                    const titleHeight = titleRef.current.offsetHeight;

                    return `bottom ${offset + titleHeight}px`;
                },

                pin: titleRef.current,
                pinSpacing: false,

                //markers: true, // временно для отладки
            });

        }, sectionRef);

        return () => ctx.revert();

    }, []);
    */}

    return (
        <section className="trade-in">

            <DefaultLeasingHero 
                img={img}
                title={t('text514')}
                mini_text1={t('text515')}
                mini_text2={t('text516')}
                mini_text3={t('text517')}
                description={description}
                btn
                btn_no_text
                btn_text={t('text518')}
                link_btn={telegramChannelLink}
            />

            <div className="leasing-section-content1  main-padding">
            
                <div className="leasing-section-content1-title">
                    <h1 className='title-font-family font-size-1-5'>{t('text519')}</h1>
                    <h1 className='title-font-family font-size-1-5'>{t('text520')}</h1>
                </div>


                <div className="leasing-section-content1-grid leasing-section-content1-grid-triger">

                    <div className="leasing-section-content1-grid-left">
                        <h2 ref={titleRef} className='title-font-family font-size-1'>{t('text521')}</h2>
                    </div>

                    <div className="leasing-section-content1-grid-right">

                        <div className="leasing-section-content1-grid-right-item">
                            <h2 className='title-font-family font-size-0-7'>{t('text522')}</h2>
                            <p className='description-title-font-family font-size-0-56'>{t('text523')}</p>
                            <p className='title-font-family font-size-0-56'>{t('text524')}</p>
                            <p className='description-title-font-family font-size-0-56'>{t('text525')}</p>
                        </div>

                        <div className="leasing-section-content1-grid-right-item">
                            <h2 className='title-font-family font-size-0-7'>{t('text526')}</h2>
                            <p className='title-font-family font-size-0-56'>{t('text527')}</p>
                            <p className='description-title-font-family font-size-0-56'>{t('text528')}</p>
                        </div>

                        <div className="leasing-section-content1-grid-right-item">
                            <h2 className='title-font-family font-size-0-7'>{t('text529')}</h2>
                            <p className='description-title-font-family font-size-0-56'>{t('text530')}</p>
                            <p className='description-title-font-family font-size-0-56'>{t('text531')}</p>
                            <p className='description-title-font-family font-size-0-56'>{t('text532')}</p>
                        </div>

                        <div className="leasing-section-content1-grid-right-item">
                            <h2 className='title-font-family font-size-0-7'>{t('text533')}</h2>
                            <p className='description-title-font-family font-size-0-56'>{t('text534')}</p>
                            <p className='description-title-font-family font-size-0-56'>{t('text535')}</p>
                        </div>

                    </div>

                </div>

            </div>

            <div className="leasing-section-content2 main-padding">

                <div className="leasing-section-content2-content">

                    <div className="leasing-section-content2-item">
                        <img src={svg1} alt="" />
                        <h2 className='title-font-family font-size-0-7'>{t('text536')}</h2>
                        <p className='font-size-0-5'>
                            {t('text537')}
                        </p>
                    </div>
                    <div className="leasing-section-content2-item">
                        <img src={svg2} alt="" />
                        <h2 className='title-font-family font-size-0-7'>{t('text538')}</h2>
                        <p className='font-size-0-5'>
                            {t('text539')}
                        </p>
                    </div>
                    <div className="leasing-section-content2-item">
                        <img src={svg3} alt="" />
                        <h2 className='title-font-family font-size-0-7'>{t('text540')}</h2>
                        <p className='font-size-0-5'>
                            {t('text541')}
                        </p>
                    </div>
                    <div className="leasing-section-content2-item">
                        <img src={svg4} alt="" />
                        <h2 className='title-font-family font-size-0-7'>{t('text542')}</h2>
                        <p className='font-size-0-5'>
                            {t('text543')}
                        </p>
                    </div>
                    <div className="leasing-section-content2-item">
                        <img src={svg5} alt="" />
                        <h2 className='title-font-family font-size-0-7'>{t('text544')}</h2>
                        <p className='font-size-0-5'>
                            {t('text545')}
                        </p>
                    </div>
                    
                </div>

            </div>

        </section>
    )
}


export default TradeIn