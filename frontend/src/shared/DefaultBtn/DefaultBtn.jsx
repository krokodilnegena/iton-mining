import './DefaultBtn.css'
import { Link } from 'react-router-dom'


const DefaultBtn = ( {text, url, big_text_size} ) => {
    return (
        <Link to={url} className={big_text_size ? 'default-btn font-size-0-9' : "default-btn font-size-0-5"}>
            {text}
        </Link>
    )
}

export default DefaultBtn