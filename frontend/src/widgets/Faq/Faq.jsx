import './Faq.css'
import CoolBtn from '../../shared/CoolBtn/CoolBtn';
import x from '../../assets/svg/x.svg'

import { useState } from 'react';
import { telegramManagerLink } from '../../conf';
import { useLanguage } from '../../context/LanguageContext';


const Faq = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const { t } = useLanguage()

    const faq = [
        {
        question: t('text255'),
        answer: t('text256'),
        },

        {
        question: t('text257'),
        answer: t('text258'),
        },

        {
        question: t('text259'),
        answer: t('text260'),
        },

        {
        question: t('text261'),
        answer: t('text262'),
        },

        {
        question: t('text263'),
        answer: t('text264'),
        },

        {
        question: t('text265'),
        answer: t('text266'),
        },

        {
        question: t('text267'),
        answer: t('text268'),
        },

        {
        question: t('text269'),
        answer: t('text270'),
        },

        {
        question: t('text271'),
        answer: t('text272'),
        },

        {
        question: t('text273'),
        answer: t('text274'),
        },

        {
        question: t('text275'),
        answer: t('text276'),
        },

        {
        question: t('text277'),
        answer:
            t('text278'),
        },
    ];

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };


    return (
        <div className="under-asic-section-faq main-padding">

            <div className="under-asic-section-faq-left">
                <div className="under-asic-section-faq-left-text">
                    <h1>{t('text251')}</h1>
                    <h2>{t('text252')}</h2>
                    <p>{t('text253')}</p>
                    <CoolBtn text={t('text254')} indicator={true} link={telegramManagerLink} />
                </div>
            </div>

            <div className="under-asic-section-faq-right">

                {faq.map((item, index) => (
                    <div
                    key={index}
                    className={`under-asic-section-faq-right-q-contaiter ${
                        openIndex === index ? "open-question-faq" : ""
                    }`}>
                        <div
                            className="under-asic-section-faq-right-q-contaiter-question"
                            onClick={() => toggleFaq(index)}
                        >
                            <img src={x} alt="" />
                            <h3 className='description-title-font-family'>{item.question}</h3>
                        </div>

                        <div className="under-asic-section-faq-right-q-contaiter-description">
                            <p>{item.answer}</p>
                        </div>
                    </div>
                ))}

            </div>

        </div>
    )
}


export default Faq