import './PlusBlock.css'


const PlusBlock = ({ title, text, icon}) => {
    return (
        <div className='under-asic-section-plus-item'>

            <img src={ icon } alt="" />
            <h1>{ title }</h1>
            <p className='font-size-0-56'>{ text }</p>
        
        </div>
    )
}

export default PlusBlock