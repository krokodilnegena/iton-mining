import './TelegramPostForm.css'

import { useState } from 'react'

import { Link } from 'react-router-dom'

import tg_image from '../../assets/images/media_tg.png'
import tg_dialog from '../../assets/images/tg_dialog.png'
import tg_dialog2 from '../../assets/images/tg_dialog2.png'

import CoolBtn from '../../shared/CoolBtn/CoolBtn'

import { SendTelegram } from '../../api/shopApi'

import { useLanguage } from '../../context/LanguageContext'

import { telegramChannelLink, telegramManagerLink } from '../../conf'

const TelegramPostForm = () => {
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [message, setMessage] = useState('')

    const { t, language } = useLanguage()

    const handleSubmit = async (e) => {
        e.preventDefault()

        await SendTelegram({name, phone})
        setName('')
        setPhone('')
        setMessage(t('text2911'))
    }

    return (
        <div className="under-asic-section-telegram main-padding">

            <div className="under-asic-section-telegram-container">

                <div className="under-asic-section-telegram-container-item under-asic-section-telegram-container-item-bimg">

                    <div className="under-asic-section-telegram-container-item-text">
                        <h1>{t('text279')}</h1>
                        <h2>#{t('text280')}</h2>
                        {/* <p>Отчет по майнингу каждую неделю</p> */}
                        <CoolBtn text={t('text281')} second={true} link={telegramChannelLink} />
                    </div>

                    <img src={tg_image} alt="" className='under-asic-section-telegram-container-item-text-img' />

                </div>

                <div className="under-asic-section-telegram-container-item under-asic-section-telegram-container-item-middle">

                    <div className="under-asic-section-telegram-container-item-text">
                        <h1>{t('text282')}</h1>
                        <p>{t('text283')}</p>
                        <CoolBtn text={t('text284')} indicator={true} link={telegramManagerLink} />
                    </div>

                    <img src={language === 'ru' ? tg_dialog : tg_dialog2} alt="" />

                </div>

                <div className="under-asic-section-telegram-container-item under-asic-section-telegram-container-item-thread">

                    <div className="under-asic-section-telegram-container-item-text">
                        <h1>{t('text285')}</h1>
                        <p>{t('text286')}</p>
                    </div>

                    <div className="under-asic-section-telegram-container-item-form">
                        <form onSubmit={handleSubmit}>

                            <input 
                            type="text" 
                            placeholder={t('text287')}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            />
                            <input 
                            type="text" 
                            placeholder={t('text288')}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            />

                            <p style={{color: '#008000'}}>{message}</p>

                            <button type='submit'>{t('text289')}</button>
                            <p>{t('text290')} <Link to="/privacy">{t('text291')}</Link></p>
                        </form>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default TelegramPostForm