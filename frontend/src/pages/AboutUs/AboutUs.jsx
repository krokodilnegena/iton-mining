import './AboutUs.css'

import { useRef, useLayoutEffect } from "react";

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from "gsap/ScrollSmoother";

import DefaultHero from '../../widgets/DefaultHero/DefaultHero'
import AboutItem from './ui/AboutItem/AboutItem';

import img from '../../assets/images/WelcometoIRONMINING.png'

import svg1 from '../../assets/svg/china.svg'
import svg2 from '../../assets/svg/truck.svg'
import svg3 from '../../assets/svg/certificate.svg'

import svg4 from '../../assets/svg/achievement_a6vvcrw.svg'
import svg5 from '../../assets/svg/lamp.svg'
import svg6 from '../../assets/svg/certificate.svg'

import svg7 from '../../assets/svg/lightning.svg'
import svg8 from '../../assets/svg/miners.svg'
import svg9 from '../../assets/svg/guard.svg'

import bubl from '../../assets/svg/buble.svg'

import LogisticSlider from '../Logistic/ui/LogisticSlider';

import { useLanguage } from '../../context/LanguageContext';

import { telegramChannelLink } from '../../conf';


gsap.registerPlugin(ScrollTrigger, ScrollSmoother);


export default function AboutUs() {
    const containerRef = useRef(null);
    const fillRef = useRef(null);

    const { t } = useLanguage()

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
        gsap.fromTo(
            fillRef.current,
            {
            width: "0%",
            },
            {
            width: "100%",
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 40%",
                end: "bottom 45%",
                scrub: true,
            },
            }
        );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="about-us-section-wrapper">

            <section className='about-us-section'>
                <DefaultHero 
                    second={true} 
                    image={img} title={t('text372')} 
                    sub_title={t('text371')}
                />

                <section ref={containerRef} className="about-us-section-logo main-padding">
                    <h1 className='font-size-1 about-us-section-logo-text'>
                        {t('text373')}
                    </h1>

                    <div className="about-us-section-logo-title">
                        <h1 className='about-us-section-logo-title-base font-size-6'>IRON MINING</h1>
                        <h1 ref={fillRef} className='about-us-section-logo-title-fill font-size-6'>IRON MINING</h1>
                    </div>
                </section>

                <section className="about-us-section-logistic main-padding">
                    <AboutItem
                        icon1={svg1}    
                        icon2={svg2}    
                        icon3={svg3}    
                        item1={t('text374')}
                        item2={t('text375')}
                        item3={t('text376')}
                        title={t('text377')}
                        description={t('text378')}
                        bottom_description={t('text379')}
                        link_title={t('text380')}
                        link_url={'/logistics'}
                    />

                    <AboutItem
                        icon1={svg4}    
                        icon2={svg5}    
                        icon3={svg6}    
                        item1={t('text381')}
                        item2={t('text382')}
                        item3={t('text383')}
                        title={t('text384')}
                        description={t('text385')}
                        bottom_description={t('text386')}
                        link_title={t('text387')}
                        link_url={'/catalog'}
                    />

                    <AboutItem
                        icon1={svg7}    
                        icon2={svg8}    
                        icon3={svg9}    
                        item1={t('text388')}
                        item2={t('text389')}
                        item3={t('text390')}
                        title={t('text391')}
                        description={t('text392')}
                        bottom_description={t('text393')}
                        link_title={t('text394')}
                        link_url={telegramChannelLink}
                    />
                </section>

                <section className="about-us-section-slider main-padding">

                    <div className="about-us-section-red-round">
                        <img data-speed="0.6" src={bubl} alt="" />
                    </div>

                    <div className="about-us-section-slider-top-text">
                        <h1 className='font-size-1-1'>{t('text395')}</h1>
                        <p className='font-size-0-56'>{t('text396')} <br /> {t('text397')}</p>
                    </div>

                    <LogisticSlider />

                </section>
            </section>

        </section>
    )
}
