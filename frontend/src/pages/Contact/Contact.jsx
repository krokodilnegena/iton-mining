import './Contact.css'
import img from '../../assets/images/contact_1.webp'

import CoolBtn from '../../shared/CoolBtn/CoolBtn'
import TelegramPostForm from '../../widgets/TelegramPostForm/TelegramPostForm'

import { useState, useEffect } from 'react'

import { GetContact } from '../../api/shopApi'

import { useLanguage } from '../../context/LanguageContext'


const Contact = () => {

    const { t } = useLanguage()

    const [contact, setContact] = useState({
        contacts: [],
        managers: [],
        channels: []
    })

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await GetContact()
                setContact({
                    contacts: data.contacts,
                    managers: data.managers,
                    channels: data.channels
                })
            } catch (e) {
                console.log(e)
            }
        }

        loadData()
    }, [])
    return (
        <section className="contact-page">

            <h1 className="contact-page-title title-font-family font-size-1-7 main-padding">{t('text502')}</h1>
            
            <div className="contact-page-content main-padding">

                <div className="contact-page-content-social">

                    <div className="contact-page-content-social-item">
                        <h2 className='title-font-family font-size-0-6'>{t('text503')}:</h2>
                        <a className='contact-page-content-social-item-link font-size-0-56' href='#'>{contact?.contacts?.phone}</a>
                    </div>

                    <div className="contact-page-content-social-item">
                        <h2 className='title-font-family font-size-0-6'>{t('text504')}:</h2>
                        <a className='contact-page-content-social-item-link font-size-0-56' href='#'>{contact?.contacts?.email}</a>
                    </div>

                    <div className="contact-page-content-social-item">
                        <h2 className='title-font-family font-size-0-6'>{t('text505')}:</h2>
                        <p className='font-size-0-56'>{contact?.contacts?.INN}</p>
                        <p className='font-size-0-56'>{contact?.contacts?.KPP}</p>
                        <p className='font-size-0-56'>{contact?.contacts?.OGRN}</p>
                    </div>

                    <div className="contact-page-content-social-item">
                        <h2 className='title-font-family font-size-0-6'>{t('text506')}:</h2>

                        <div className="contact-page-content-social-item-sc">
                            {contact?.managers.map((mng) => (
                                mng.contact_user 
                                    ?
                                        <a style={{background: mng.img_color}} key={mng.id} href={mng.link} className="contact-page-content-social-item-icon">
                                            <img src={mng?.img} alt="" />
                                        </a>
                                    :
                                        null
                            ))}
                        </div>
                        
                    </div>

                    <div className="contact-page-content-social-item">
                        <h2 className='title-font-family font-size-0-6'>{t('text507')}:</h2>

                        <div className="contact-page-content-social-item-sc">
                            {contact?.channels.map((chnl) => (
                                <a style={{background: chnl.img_color}} key={chnl.id} href={chnl.link} className="contact-page-content-social-item-icon">
                                    <img src={chnl?.img} alt="" />
                                </a>
                            ))}
                        </div>
                        
                    </div>

                </div>

                <div className="contact-page-content-address">

                    {contact?.contacts?.foregin_address?.map((addr) => (
                        <div key={addr.id} className="contact-page-content-address-item">

                            <div className="contact-page-content-address-item-left">
                                <h2 className='title-font-family font-size-0-9'>{addr.city}</h2>

                                <div className="contact-page-content-address-item-left-desc">
                                    <p className='font-size-0-7'>{addr.address}</p>
                                    <CoolBtn text='Показать на карте' link={addr.address_link} />
                                </div>
                            </div>

                            <div className="contact-page-content-address-item-right">
                                <img src={addr.image} alt="" />
                            </div>

                        </div>
                    ))}
                    
                </div>
                
            </div>

            <TelegramPostForm />

        </section>
    )
}

export default Contact