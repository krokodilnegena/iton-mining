import './MobileMenu.css'

import img from '../../assets/svg/logo-dark.svg'

import { Link } from 'react-router-dom'

import { useLocation } from 'react-router-dom'

import { useOpenMenu } from '../../context/MenuOpenContext'
import { useLanguage } from '../../context/LanguageContext'

import { SmoothLink } from '../../fitch/SmoothLink'
import DefaultBtn from '../../shared/DefaultBtn/DefaultBtn'


const MobileMenu = () => {
    const { openMenu, toggleOpenMenu } = useOpenMenu()
    const { t, language, changeLanguage } = useLanguage()

    const location = useLocation()

    return (
        <section className={openMenu ? 'mobile-menu mobile-menu-open' : 'mobile-menu'}>

            <div className="mobile-menu-title mobile-menu-padding">
                
                <div className="mobile-menu-title-left">
                    <div className="header-section-bottom-left-side-logo">
                        <img src={img} alt="" />
                    </div>
                </div>

                <div className="mobile-menu-title-right">
                    <svg onClick={() => toggleOpenMenu()} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g id="bytesize:close">
                    <path id="Vector" d="M4 13L13 4M13 13L4 4" stroke="black" stroke-linecap="round" stroke-linejoin="round"></path>
                    </g>
                    </svg>
                </div>

            </div>


            <div className="mobile-menu-language-btns mobile-menu-padding">
                <button
                    onClick={() => changeLanguage('ru')}
                    disabled={language === 'ru'}
                    className='font-size-0-8'
                >
                    RU
                </button>
                /
                <button
                    onClick={() => changeLanguage('ua')}
                    disabled={language === 'ua'}
                    className='font-size-0-8'
                >
                    UA
                </button>
            </div>

            <div className="mobile-menu-all-links mobile-menu-padding">
                <SmoothLink onClick={() => toggleOpenMenu()} cls={location.pathname === "/catalog" ? "red-header-link" : ""} to={'/catalog'}><span className='font-size-0-9'>Каталог</span></SmoothLink>
                <SmoothLink onClick={() => toggleOpenMenu()} cls={location.pathname === "/trade-in" ? 'red-header-link' : '' } to="/trade-in"><span className='font-size-0-9'>Trade-in</span></SmoothLink>
                <SmoothLink onClick={() => toggleOpenMenu()} cls={location.pathname === "/leasing" ? 'red-header-link' : '' } to="/leasing"><span className='font-size-0-9'>Лизинг</span></SmoothLink>
                <SmoothLink onClick={() => toggleOpenMenu()} cls={location.pathname === "/logistics" ? 'red-header-link' : '' } to="/logistics"><span className='font-size-0-9'>Логистика</span></SmoothLink>
                <SmoothLink onClick={() => toggleOpenMenu()} cls={location.pathname === "/about" ? 'red-header-link' : '' } to="/about"><span className='font-size-0-9'>О нас</span></SmoothLink>
                <SmoothLink onClick={() => toggleOpenMenu()} cls={location.pathname === "/calculator" ? 'red-header-link' : '' } to="/calculator"><span className='font-size-0-9'>Калькулятор</span></SmoothLink>
                <SmoothLink onClick={() => toggleOpenMenu()} cls={location.pathname === "/guarantee" ? 'red-header-link' : '' } to="/guarantee"><span className='font-size-0-9'>Гарантия</span></SmoothLink>
                <SmoothLink onClick={() => toggleOpenMenu()} cls={location.pathname === "/delivery-and-payment" ? 'red-header-link' : '' } to="/delivery-and-payment"><span className='font-size-0-9'>Доставка и оплата</span></SmoothLink>
                <SmoothLink onClick={() => toggleOpenMenu()} cls={location.pathname === "/contact" ? 'red-header-link' : '' } to="/contact"><span className='font-size-0-9'>Контакты</span></SmoothLink>
            </div>

            <div className="mobile-menu-consul mobile-menu-padding">
                <DefaultBtn text={'Консультация'} big_text_size />
            </div>

        </section>
    )
}


export default MobileMenu