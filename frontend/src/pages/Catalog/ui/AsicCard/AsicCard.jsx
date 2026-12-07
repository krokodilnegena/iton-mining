import './AsicCard.css'
import DefaultBtn from '../../../../shared/DefaultBtn/DefaultBtn'
import { Link } from 'react-router-dom'


const AsicCard = ({ name, power, coin, price, image, slug }) => {
    return(
        <Link to={`/catalog/${slug}`} className="catalog-section-container-right-side-asic-list-item">
            <img src={image} alt="" />
            <p className="title-font-family font-size-0-5">{name}</p>
            <div className="catalog-section-container-right-side-asic-list-item-property">
                <p>
                    <span className='font-size-0-45'>Потребление</span>
                    <span className='font-size-0-45'>{power} W</span>
                </p>
                <p>
                    <span className='font-size-0-45'>Монета</span>
                    <span className='font-size-0-45'>{coin}</span>
                </p>
            </div>
            <p className="catalog-section-container-right-side-asic-list-item-price font-size-0-8">
                {price === "0" ? "Цена по запросу" : 
                <>
                    {price}
                    <span className='font-size-0-5'>$</span>
                </>}
            </p>

            <DefaultBtn text='Заказать' url={slug} />
        </Link>
    )
}


export default AsicCard