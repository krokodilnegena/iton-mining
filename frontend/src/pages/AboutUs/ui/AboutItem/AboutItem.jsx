import './AboutItem.css'

import { Link } from 'react-router-dom'

const AboutItem = ({icon1, icon2, icon3, item1, item2, item3, title, description, bottom_description, link_title, link_url}) => {
    return (
        <div className="about-us-section-logistic-item">

            <div className="about-us-section-logistic-item-left">
                <h1 className='font-size-1-1'>{title}</h1>
                <p className='font-size-0-5'>{description}</p>
            </div>

            <div className="about-us-section-logistic-item-right">

                <div className="about-us-section-logistic-item-right-container">

                    <div className="about-us-section-logistic-item-right-container-item">
                        <img src={icon1} alt="" />
                        <h1 className='font-size-0-6'>{item1}</h1>
                    </div>

                    <div className="about-us-section-logistic-item-right-container-item">
                        <img src={icon2} alt="" />
                        <h1 className='font-size-0-6'>{item2}</h1>
                    </div>

                    <div className="about-us-section-logistic-item-right-container-item">
                        <img src={icon3} alt="" />
                        <h1 className='font-size-0-6'>{item3}</h1>
                    </div>

                </div>

                <p className='about-us-section-logistic-item-right-description font-size-0-5'>{bottom_description}</p>

                <Link className='about-us-section-logistic-item-right-link' to={link_url}>
                    <span className='font-size-0-5'>{link_title}</span>

                    <svg width="26" height="9" viewBox="0 0 26 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M25.3536 4.85355C25.5488 4.65829 25.5488 4.34171 25.3536 4.14645L22.1716 0.964466C21.9763 0.769204 21.6597 0.769204 21.4645 0.964466C21.2692 1.15973 21.2692 1.47631 21.4645 1.67157L24.2929 4.5L21.4645 7.32843C21.2692 7.52369 21.2692 7.84027 21.4645 8.03553C21.6597 8.2308 21.9763 8.2308 22.1716 8.03553L25.3536 4.85355ZM0 5H25V4H0L0 5Z" fill="black"></path>
                    </svg>
                </Link>

            </div>

        </div>
    )
}

export default AboutItem