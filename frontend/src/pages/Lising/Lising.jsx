import './Lising.css'
import img from '../../assets/images/leasing_1.webp'

import svg1 from '../../assets/svg/leasing_svg_1.svg'
import svg2 from '../../assets/svg/leasing_svg_2.svg'
import svg3 from '../../assets/svg/leasing_svg_3.svg'
import svg4 from '../../assets/svg/leasing_svg_4.svg'
import svg5 from '../../assets/svg/leasing_svg_5.svg'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

import Faq from '../../widgets/Faq/Faq'
import TelegramPostForm from '../../widgets/TelegramPostForm/TelegramPostForm'
import DefaultLeasingHero from '../../widgets/DefaultLeasingHero/DefaultLeasingHero'

import DefaultBtn from '../../shared/DefaultBtn/DefaultBtn'

import { useLanguage } from '../../context/LanguageContext'

import { telegramChannelLink } from '../../conf'

gsap.registerPlugin(ScrollTrigger);


const Lising = () => {

    const { t } = useLanguage()

    const sectionRef = useRef(null);
    const titleRef = useRef(null);

    const description = [
        t('text443'),
        t('text444'),
        t('text4441'),
        t('text4442'),
        t('text4443'),
        t('text4444'),
    ]

    const getIndex = () => {
        return window.innerHeight / 100 + window.innerWidth / 100;
    };

    useLayoutEffect(() => {

        const ctx = gsap.context(() => {

            ScrollTrigger.create({
                trigger: ".leasing-section-content1-grid",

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

    return (
        <section ref={sectionRef} className="leasing-section">

            <DefaultLeasingHero 
            img={img} 
            title={t('text445')} 
            mini_text1={t('text446')} 
            mini_text2={t('text447')} 
            mini_text3={t('text448')} 
            description={description}
            btn
            btn_text={t('text449')}
            link_btn={telegramChannelLink}
            />

            <div className="leasing-section-content1  main-padding">

                <div className="leasing-section-content1-title">
                    <h1 className='title-font-family font-size-1-5'>{t('text450')}</h1>
                    <h1 className='title-font-family font-size-1-5'>{t('text451')}</h1>
                </div>


                <div className="leasing-section-content1-grid">

                    <div className="leasing-section-content1-grid-left">
                        <h2 ref={titleRef} className='title-font-family font-size-1'>{t('text452')}</h2>
                    </div>

                    <div className="leasing-section-content1-grid-right">

                        <div className="leasing-section-content1-grid-right-item">
                            <h2 className='title-font-family font-size-0-7'>{t('text453')}</h2>
                            <p className='description-title-font-family font-size-0-56'>{t('text454')}</p>
                            <p className='title-font-family font-size-0-56'>{t('text455')}</p>
                            <p className='description-title-font-family font-size-0-56'>{t('text456')}</p>
                        </div>

                        <div className="leasing-section-content1-grid-right-item">
                            <h2 className='title-font-family font-size-0-7'>{t('text457')}</h2>
                            <p className='title-font-family font-size-0-56'>{t('text458')}</p>
                            <p className='description-title-font-family font-size-0-56'>{t('text459')}</p>
                        </div>

                        <div className="leasing-section-content1-grid-right-item">
                            <h2 className='title-font-family font-size-0-7'>{t('text460')}</h2>
                            <p className='description-title-font-family font-size-0-56'>{t('text461')}</p>
                            <p className='description-title-font-family font-size-0-56'>{t('text462')}</p>
                            <p className='description-title-font-family font-size-0-56'>{t('text463')}</p>
                        </div>

                        <div className="leasing-section-content1-grid-right-item">
                            <h2 className='title-font-family font-size-0-7'>{t('text464')}</h2>
                            <p className='description-title-font-family font-size-0-56'>{t('text465')}</p>
                            <p className='description-title-font-family font-size-0-56'>{t('text466')}</p>
                        </div>

                    </div>

                </div>

            </div>

            <div className="leasing-section-content2 main-padding">

                <div className="leasing-section-content2-content">

                    <div className="leasing-section-content2-item">
                        <img src={svg1} alt="" />
                        <h2 className='title-font-family font-size-0-7'>{t('text467')}</h2>
                        <p className='font-size-0-5'>
                            {t('text468')}
                        </p>
                    </div>
                    <div className="leasing-section-content2-item">
                        <img src={svg2} alt="" />
                        <h2 className='title-font-family font-size-0-7'>{t('text469')}</h2>
                        <p className='font-size-0-5'>
                            {t('text470')}
                        </p>
                    </div>
                    <div className="leasing-section-content2-item">
                        <img src={svg3} alt="" />
                        <h2 className='title-font-family font-size-0-7'>{t('text471')}</h2>
                        <p className='font-size-0-5'>
                            {t('text472')}
                        </p>
                    </div>
                    <div className="leasing-section-content2-item">
                        <img src={svg4} alt="" />
                        <h2 className='title-font-family font-size-0-7'>{t('text473')}</h2>
                        <p className='font-size-0-5'>
                            {t('text474')}
                        </p>
                    </div>
                    <div className="leasing-section-content2-item">
                        <img src={svg5} alt="" />
                        <h2 className='title-font-family font-size-0-7'>{t('text475')}</h2>
                        <p className='font-size-0-5'>
                            {t('text476')}
                        </p>
                    </div>
                    
                </div>

            </div>

            <div className="leasing-section-content3">
                <Faq />
            </div>

            <div className="leasing-section-content4 main-padding">

                <div className="leasing-section-content4-content">
                    <h1 className='title-font-family font-size-0-8'>{t('text477')}</h1>
                    <p className='font-size-0-56'>
                        {t('text478')}
                    </p>
                </div>
                
            </div>

            <div className="leasing-section-content5">
                <TelegramPostForm />
            </div>

        </section>
    )
}

export default Lising