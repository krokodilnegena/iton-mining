import './DefaultLeasingHero.css'
import DefaultBtn from '../../shared/DefaultBtn/DefaultBtn'


const DefaultLeasingHero = ({ img, title, mini_text1, mini_text2, mini_text3, description, second_style, btn, btn_no_text, btn_text, link_btn }) => {
    return (
        <div className="leasing-section-toptext  main-padding">

            <h1 className='title-font-family font-size-1-7'>{title}</h1>

            <p className={second_style ? 'title-font-family font-size-1 leasing-section-toptext-mini-desc-second' : 'title-font-family font-size-1 leasing-section-toptext-mini-desc'}>{mini_text1} <span className='red-header-link title-font-family'>{mini_text2}</span> {mini_text3}</p>

            <div className={second_style ? "leasing-section-toptext-description-second" : "leasing-section-toptext-description"}>
                {description?.map((desc, index) => (
                    <p key={index} className="font-size-0-8">
                        {desc}
                    </p>
                ))}
            </div>

            {btn 
                ?
                    <div className="leasing-section-raschet">
                        {btn_no_text ? null : <p><i className='font-size-0-5'>Оформление лизинга для физических лиц возможно после индивидуального рассмотрения заявки.</i></p>}
                    
                        <DefaultBtn url={link_btn} text={btn_text} />
                    </div>
                :
                    null
            }

            <div className="leasing-section-toptext-img-container">
                {img ? <img src={img} alt="" /> : null}
            </div>

        </div>
    )
}

export default DefaultLeasingHero