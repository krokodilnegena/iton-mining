import './Privacy.css'
import { domenName, siteName } from '../../conf'

import { useLanguage } from '../../context/LanguageContext'


const Privacy = () => {
    const { t } = useLanguage()
    
    return (
        <section className="privacy main-padding">
            <p className='font-size-1-7'>{t('text569')}</p>

            <div className="privacy-content">

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text1')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text2')}{domenName}{t('text195')}{siteName}{t('text196')}</p>
                        <p>{t('text3')}</p>
                        <p>{t('text4')}</p>
                        <p>{t('text5')}</p>
                        <p>{t('text6')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text7')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text8')}</p>
                        <ul>
                            <li><strong>{t('text9')}</strong>{t('text10')}</li>
                            <li><strong>{t('text11')}</strong>{t('text12')}</li>
                            <li><strong>{t('text13')}</strong>{t('text14')}</li>
                            <li><strong>{t('text15')}</strong>{t('text16')}</li>
                            <li><strong>{t('text17')}</strong>{t('text18')}</li>
                        </ul>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text19')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text20')}</p>
                        <ul>
                            <li>{t('text21')}</li>
                            <li>{t('text22')}</li>
                            <li>{t('text23')}</li>
                            <li>{t('text24')}</li>
                            <li>{t('text25')}</li>
                            <li>{t('text26')}</li>
                            <li>{t('text27')}</li>
                        </ul>
                        <p>{t('text28')}</p>
                        <p>{t('text29')}</p>
                        <p>{t('text30')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text31')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text32')}</p>
                        <ul>
                            <li>{t('text33')}</li>
                            <li>{t('text34')}</li>
                            <li>{t('text35')}</li>
                            <li>{t('text36')}</li>
                            <li>{t('text37')}</li>
                            <li>{t('text38')}</li>
                            <li>{t('text39')}</li>
                            <li>{t('text40')}</li>
                        </ul>
                        <p>{t('text41')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text42')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text43')}</p>
                        <p>{t('text44')}</p>
                        <ul>
                            <li>{t('text45')}</li>
                            <li>{t('text46')}</li>
                            <li>{t('text47')}</li>
                            <li>{t('text48')}</li>
                            <li>{t('text49')}</li>
                            <li>{t('text50')}</li>
                        </ul>
                        <p>{t('text51')}</p>
                        <p>{t('text52')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text53')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text54')}</p>
                        <p>{t('text55')}</p>
                        <p>{t('text56')}</p>
                        <p>{t('text57')}</p>
                        <p>{t('text58')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text59')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text60')}</p>
                        <p>{t('text61')}</p>
                        <p>{t('text62')}</p>
                        <ul>
                            <li>{t('text63')}</li>
                            <li>{t('text64')}</li>
                            <li>{t('text65')}</li>
                            <li>{t('text66')}</li>
                        </ul>
                        <p>{t('text67')}</p>
                        <p>{t('text68')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text69')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text70')}</p>
                        <ul>
                            <li>{t('text71')}</li>
                            <li>{t('text72')}</li>
                            <li>{t('text73')}</li>
                            <li>{t('text74')}</li>
                            <li>{t('text75')}</li>
                            <li>{t('text76')}</li>
                            <li>{t('text77')}</li>
                            <li>{t('text78')}</li>
                            <li>{t('text79')}</li>
                            <li>{t('text80')}</li>
                        </ul>
                        <p>{t('text81')}</p>
                        <p>{t('text82')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text83')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text84')}</p>
                        <p>{t('text85')}</p>
                        <p>{t('text86')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text87')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text88')}</p>
                        <p>{t('text89')}</p>
                        <p>{t('text90')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text91')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text92')}</p>
                        <p>{t('text93')}</p>
                        <p>{t('text94')}</p>
                        <p>{t('text95')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text96')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text97')}</p>
                        <p>{t('text98')}</p>
                        <p>{t('text99')}</p>
                        <p>{t('text100')}</p>
                    </div>
                </div>

                <div className="privacy-content-container">
                    <div className="privacy-content-container-title">
                        <h2>{t('text101')}</h2>
                    </div>
                    <div className="privacy-content-container-item">
                        <p>{t('text102')}</p>
                        <p>{t('text103')}</p>
                        <p>{t('text104')}</p>
                        <p>{t('text105')}</p>
                    </div>
                </div>

            </div>

        </section>
    )
}

export default Privacy