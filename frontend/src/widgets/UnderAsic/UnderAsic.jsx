import './UnderAsic.css'
import PlusBlock from './ui/PlusBlock/PlusBlock'
import medal from '../../assets/svg/medal.svg'
import light from '../../assets/svg/light.svg'
import box from '../../assets/svg/box.svg'
import people from '../../assets/svg/people.svg'

import Faq from '../Faq/Faq'
import TelegramPostForm from '../TelegramPostForm/TelegramPostForm'

import { useLanguage } from '../../context/LanguageContext'


const UnderAsic = () => {

    const { t } = useLanguage()

    return(
        <section className="under-asic-section">

            <div className="under-asic-section-plus">
                <PlusBlock 
                    title={t('text243')}    
                    text={t('text244')}
                    icon={medal}
                />
                <PlusBlock 
                    title={t('text245')}    
                    text={t('text246')}
                    icon={light}
                />
                <PlusBlock 
                    title={t('text247')}   
                    text={t('text248')}
                    icon={box}
                />
                <PlusBlock 
                    title={t('text249')}   
                    text={t('text250')}
                    icon={people}
                />
            </div>

            <Faq />
            
            <TelegramPostForm />
        </section>
    )
}

export default UnderAsic