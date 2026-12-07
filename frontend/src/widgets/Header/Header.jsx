import './Header.css'
import img from '../../assets/svg/logo-dark.svg'
import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import arr from '../../assets/svg/mini-arr.svg'
import { useState, useEffect, useRef } from 'react'

import { SmoothLink } from '../../fitch/SmoothLink'

import { GetManagers, getRates, GetContact } from '../../api/shopApi'

import { useLanguage } from '../../context/LanguageContext'
import { useOpenMenu } from '../../context/MenuOpenContext'


const Header = () => {
    const { t, language, changeLanguage } = useLanguage()
    const { toggleOpenMenu } = useOpenMenu()
    let location = useLocation()

    const [open, setOpen] = useState(false)
    const [rates, setRates] = useState({
        BTC: '',
        ETH: '',
        ZEC: '',
        LTC: '',
        DOGE: '',
        KAS: '',
        USD: ''
    })
    const [contact, setContact] = useState([])
    const [phone, setPhone] = useState([])
    const headerRef = useRef(null)

    const toggleOpen = () => {
        setOpen((prev) => !prev)
    }

    useEffect(() => {
        const loadManagers = async () => {
            try {
                const contact_data = await GetManagers()
                setContact(contact_data)

                const set_phone = await GetContact()
                setPhone(set_phone.contacts)

                console.log(contact_data)
            } catch(e) {
                console.log(e)
            }
        }

        loadManagers()
    }, [])

    useEffect(() => {
        const loadRates = async () => {
            try {
                const data = await getRates()
                setRates({
                    BTC: data.BTC_USD,
                    ETH: data.ETH_USD,
                    ZEC: data.ZEC_USD,
                    LTC: data.LTC_USD,
                    DOGE: data.DOGE_USD,
                    KAS: data.KAS_USD,
                    USD: data.USD_UAH
                })
            } catch (e) {
                console.log(e)
            }
        }

        loadRates()

        const handleClickOutside = (e) => {
            if (headerRef.current && !headerRef.current.contains(e.target)) {
                setOpen(false) // закрываем
            }
        }

        document.addEventListener("click", handleClickOutside)

        return () => {
            document.removeEventListener("click", handleClickOutside)
        }

    }, [])

    return (
        <section ref={headerRef} className="header-section">

            <div className="header-section-top main-padding">

                <div className="header-section-top-left-side">
                    <a className='font-size-0-5' href="#">{phone?.phone}</a>
                    <SmoothLink cls={location.pathname === "/guarantee" ? 'red-header-link' : '' } to="/guarantee"><span className='font-size-0-5'>{t('text562')}</span></SmoothLink>
                    <SmoothLink cls={location.pathname === "/delivery-and-payment" ? 'red-header-link' : '' } to="/delivery-and-payment"><span className='font-size-0-5'>{t('text563')}</span></SmoothLink>
                    <SmoothLink cls={location.pathname === "/contact" ? 'red-header-link' : '' } to="/contact"><span className='font-size-0-5'>{t('text564')}</span></SmoothLink>
                </div>

                <div className="header-section-top-right-side">

                    <div className="header-section-top-right-side-language">
                            <button
                                onClick={() => changeLanguage('ru')}
                                disabled={language === 'ru'}
                                className='font-size-0-56'
                            >
                                RU
                            </button>
                            /
                            <button
                                onClick={() => changeLanguage('ua')}
                                disabled={language === 'ua'}
                                className='font-size-0-56'
                            >
                                UA
                            </button>
                    </div>

                    <div className="header-section-top-right-side-rates">
                        <div className="rates-track">

                            <div className="rates-group">
                                <p className='font-size-0-5'>BTC: <span>{rates.BTC} $</span></p>
                                <p className='font-size-0-5'>ETH: <span>{rates.ETH} $</span></p>
                                <p className='font-size-0-5'>ZEC: <span>{rates.ZEC} $</span></p>
                                <p className='font-size-0-5'>LTC: <span>{rates.LTC} $</span></p>
                                <p className='font-size-0-5'>DOGE: <span>{rates.DOGE} $</span></p>
                                <p className='font-size-0-5'>KAS: <span>{rates.KAS} $</span></p>
                                <p className='font-size-0-5'>USD: <span>{rates.USD} $</span></p>
                            </div>

                            <div className="rates-group">
                                <p className='font-size-0-5'>BTC: <span>{rates.BTC} $</span></p>
                                <p className='font-size-0-5'>ETH: <span>{rates.ETH} $</span></p>
                                <p className='font-size-0-5'>ZEC: <span>{rates.ZEC} $</span></p>
                                <p className='font-size-0-5'>LTC: <span>{rates.LTC} $</span></p>
                                <p className='font-size-0-5'>DOGE: <span>{rates.DOGE} $</span></p>
                                <p className='font-size-0-5'>KAS: <span>{rates.KAS} $</span></p>
                                <p className='font-size-0-5'>USD: <span>{rates.USD} $</span></p>
                            </div>

                            <div className="rates-group rates-group-dopgrop">
                                <p className='font-size-0-5'>BTC: <span>{rates.BTC} $</span></p>
                                <p className='font-size-0-5'>ETH: <span>{rates.ETH} $</span></p>
                                <p className='font-size-0-5'>ZEC: <span>{rates.ZEC} $</span></p>
                                <p className='font-size-0-5'>LTC: <span>{rates.LTC} $</span></p>
                                <p className='font-size-0-5'>DOGE: <span>{rates.DOGE} $</span></p>
                                <p className='font-size-0-5'>KAS: <span>{rates.KAS} $</span></p>
                                <p className='font-size-0-5'>USD: <span>{rates.USD} $</span></p>
                            </div>

                            <div className="rates-group rates-group-dopgrop">
                                <p className='font-size-0-5'>BTC: <span>{rates.BTC} $</span></p>
                                <p className='font-size-0-5'>ETH: <span>{rates.ETH} $</span></p>
                                <p className='font-size-0-5'>ZEC: <span>{rates.ZEC} $</span></p>
                                <p className='font-size-0-5'>LTC: <span>{rates.LTC} $</span></p>
                                <p className='font-size-0-5'>DOGE: <span>{rates.DOGE} $</span></p>
                                <p className='font-size-0-5'>KAS: <span>{rates.KAS} $</span></p>
                                <p className='font-size-0-5'>USD: <span>{rates.USD} $</span></p>
                            </div>

                        </div>
                    </div>

                </div>
                
            </div>

            <div className={!open ? "header-section-bottom main-padding" : "header-section-bottom main-padding padding-for-middle-header"}>

                <div className="header-section-bottom-left-side">
                    <div className="header-section-bottom-left-side-logo">
                        <Link to="/"><img src={img} alt="" /></Link>
                    </div>

                    <div className="header-section-bottom-left-side-links">
                        <div className={location.pathname === "/catalog" ? "header-section-bottom-left-side-links-catalog-btn red-catalog" : "header-section-bottom-left-side-links-catalog-btn"}>
                            <span className={open ? "span-menu-open" : ""}></span>
                            <SmoothLink to={'/catalog'}>{t('text565')}</SmoothLink>
                        </div>
                        <SmoothLink cls={location.pathname === "/trade-in" ? 'red-header-link' : '' } to="/trade-in"><span className='font-size-0-56'>Trade-in</span></SmoothLink>
                        <SmoothLink cls={location.pathname === "/leasing" ? 'red-header-link' : '' } to="/leasing"><span className='font-size-0-56'>{t('text566')}</span></SmoothLink>
                        <SmoothLink cls={location.pathname === "/logistics" ? 'red-header-link' : '' } to="/logistics"><span className='font-size-0-56'>{t('text567')}</span></SmoothLink>
                        <SmoothLink cls={location.pathname === "/about" ? 'red-header-link' : '' } to="/about"><span className='font-size-0-56'>{t('text555')}</span></SmoothLink>
                        <SmoothLink cls={location.pathname === "/calculator" ? 'red-header-link' : '' } to="/calculator"><span className='font-size-0-56'>{t('text568')}</span></SmoothLink>
                    </div>
                </div>

                <div className="header-section-bottom-right-side">
                    {contact?.map((cnt) => (
                        cnt.header_contact
                            ?
                                <a key={cnt.id} href='#'>
                                    <img src={cnt.img} alt="" />
                                </a>
                            :
                                null
                    ))}
                </div>

                <div onClick={() => toggleOpenMenu()} className="header-section-bottom-right-side-mobile-btn">
                    <svg width="32" height="24" viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 8H31" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>
                    <path d="M1 13H31" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>
                    </svg>
                </div>

            </div>

            {/*
            <div className={!open ? "header-section-hidden main-magrin" : "header-section-hidden menu-hidden main-magrin"}>

                <div className="header-section-hidden-main-links">

                    <div className="header-section-hidden-main-links-item">
                        <Link to="/catalog" onClick={toggleOpen}>ASIC майнеры</Link>
                        <img src={arr} alt="" />
                    </div>

                    <div className="header-section-hidden-main-links-item">
                        <a href="#">Майнинг ферма</a>
                    </div>

                    <div className="header-section-hidden-main-links-item">
                        <a href="#">Контейнеры для майнинга</a>
                    </div>

                    <div className="header-section-hidden-main-links-item">
                        <a href="#">ГПУ</a>
                    </div>

                </div>

                <div className="header-section-hidden-mini-filters">

                </div>
            </div>
            */}

        </section>
    )
}

export default Header