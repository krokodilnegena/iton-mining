import './Footer.css'
import img from '../../assets/svg/logo-dark.svg'
import { GetContact } from '../../api/shopApi'
import { useEffect, useState } from 'react'

import { SmoothLink } from '../../fitch/SmoothLink'

import { useLanguage } from '../../context/LanguageContext'

const Footer = () => {
    const [contacts, setContacts] = useState([])
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState('')

    const { t } = useLanguage()

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await GetContact()
                setContacts(result)
            } catch (e) {
                setErr(e)
            } finally {
                setLoading(false)
            }
        }

        loadData()
    }, [])

    return (
        <footer className="main-footer">

            <div className="main-footer-top main-padding">

                <div className="main-footer-top-left">

                    <img className='main-footer-top-left-logo' src={img} alt="" />

                    <div className="main-footer-top-left-links">

                        <a href="#">{contacts.email}</a>
                        <a href="#">{contacts.phone}</a>

                    </div>

                </div>

                <div className="main-footer-top-right">

                    <div className="main-footer-top-right-top">

                        <div className="main-footer-top-right-top-links-item">
                            <h3>{t('text546')}</h3>
                            <a href="#">{t('text547')}</a>
                            <a href="#">{t('text548')}</a>
                            <a href="#">{t('text549')}</a>
                        </div>

                        <div className="main-footer-top-right-top-links-item">
                            <h3>{t('text550')}</h3>
                            <a href="#">Trade-in</a>
                            <a href="#">{t('text551')}</a>
                            <a href="#">{t('text552')}</a>
                            <a href="#">{t('text553')}</a>
                        </div>

                        <div className="main-footer-top-right-top-links-item">
                            <h3>{t('text554')}</h3>
                            <a href="#">{t('text555')}</a>
                            <a href="#">{t('text556')}</a>
                            <a href="#">{t('text557')}</a>
                            <a href="#">{t('text558')}</a>
                        </div>

                    </div>

                    {/*
                        <div className="main-footer-top-right-middle">
                            <h3>Контакты</h3>

                            <div className="main-footer-top-right-middle-con">

                                <div className="main-footer-top-right-middle-con-left">
                                    {contacts?.social?.map((soc) => (
                                        <a style={{ background: soc.background }} href={soc.link} key={soc.id}>
                                            <img src={soc.image} alt="" />
                                        </a>
                                    ))}
                                </div>

                                <div className="main-footer-top-right-middle-con-middle">
                                    <p>{contacts.INN}</p>
                                </div>

                                <div className="main-footer-top-right-middle-con-right">
                                    <p>{contacts.address}</p>
                                </div>

                            </div>

                        </div>
                    */}

                </div>

            </div>

            <div className="main-footer-bottom main-padding">
                <p>{t('text559')}</p>
                <SmoothLink to='/privacy'>{t('text560')}</SmoothLink>
                <SmoothLink to='/privacy-cookie'>{t('text561')}</SmoothLink>
            </div>

        </footer>
    )
}

export default Footer