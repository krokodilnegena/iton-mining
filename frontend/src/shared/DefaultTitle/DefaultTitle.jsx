import './DefaultTitle.css'


const DefaultTitle = ({ text, data }) => {
    return(
        <div className='default-title-page'>
            <h1 className="default-title-page-h1">{text}</h1>
            <span>{data}</span>
        </div>
    )
}

export default DefaultTitle