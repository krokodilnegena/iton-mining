import './DetailAsic.css'
import { useState, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import { AsicDetail } from "../../api/shopApi"
import Reviews from './ui/Reviews/Reviews'
import UnderAsic from '../../widgets/UnderAsic/UnderAsic'

import { managerLink } from '../../conf'

import { useLanguage } from '../../context/LanguageContext'

const DetailAsic = () => {
    const { slug } = useParams()

    const { t } = useLanguage()

    const [asic, setAsic] = useState(null)
    const [activeImage, setActiveImage] = useState(0)
    const [activeTab, setActiveTab] = useState("characteristics")
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState('')

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await AsicDetail(slug)
                setAsic(result)
            } catch (e) {
                setErr(e.message || 'Ошибка')
            } finally {
                setLoading(false)
            }
        }

        if (slug) {
            loadData()
        }
    }, [slug])

    if (loading) return <p>{t('text292')}</p>
    if (err) return <p>{err}</p>
    if (!asic) return null

    const sliderImages = [
        {
            id: 'main',
            image: asic.image,
        },
        ...(asic.images || []),
    ]

    return(
        <>
            <section className="detail-asic-section">

                <div className="detail-asic-section-top-container main-padding">

                    <div className="detail-asic-section-asic-slider">
                        <div className="detail-asic-section-asic-slider-tabs">
                            {sliderImages.map((item, index) => (
                                <button
                                key={item.id}
                                className={`detail-asic-section-asic-slider-tab ${
                                    activeImage === index ? 'active' : ''
                                }`}
                                onClick={() => setActiveImage(index)}
                                >
                                <img src={item.image} alt={asic.name} />
                                </button>
                            ))}
                        </div>

                        <div className="detail-asic-section-asic-slider-main">
                            <img src={sliderImages[activeImage].image} alt={asic.name} />
                        </div>
                    </div>

                    <div className="detail-asic-section-asic-info">
                        <h1>{asic.name}</h1>
                        
                        {asic.same_asics?.length > 0 
                            ?
                                <div className="detail-asic-section-asic-info-hash">
                                    <h3>{t('text293')}, {asic.hash_unit}/s:</h3>
                                    <div className="detail-asic-section-asic-info-hash-links">
                                        {asic.same_asics.map((s_asc) => (
                                            <Link 
                                                key={s_asc.id}
                                                className='' 
                                                to={`/catalog/${s_asc.slug}`}
                                            >
                                                    {parseFloat(s_asc.hash)} {asic.hash_unit}/s
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            :
                                null
                        }

                        <div className="detail-asic-section-asic-info-properties">
                            <h3>{t('text294')}:</h3>
                            <div className="detail-asic-section-asic-info-properties-con">
                                <span>{t('text295')}</span>
                                <p></p>
                                <span>{asic.coin.code}</span>
                            </div>
                            <div className="detail-asic-section-asic-info-properties-con">
                                <span>{t('text296')}</span>
                                <p></p>
                                <span>{asic.algo.name}</span>
                            </div>
                            <div className="detail-asic-section-asic-info-properties-con">
                                <span>{t('text297')}</span>
                                <p></p>
                                <span>{asic.power} W</span>
                            </div>
                            <div className="detail-asic-section-asic-info-properties-con">
                                <span>{t('text298')}</span>
                                <p></p>
                                <span>
                                    {asic.cooling ? 'Воздушное' : 'Водяное'}
                                </span>
                            </div>
                            <div className="detail-asic-section-asic-info-properties-con">
                                <span>{t('text299')}</span>
                                <p></p>
                                <span>{asic.size}</span>
                            </div>
                        </div>

                        {/* <a href="#" className="detail-asic-section-asic-info-all-properties">Все характеристики</a> */}
                    </div>

                    <div className="detail-asic-section-asic-order">
                        <div className="detail-asic-section-asic-order-price">
                            <h1>{asic.price === "0" ? 'Цена по запросу' : `${asic.price} $`}</h1>
                            <a href={managerLink}>{t('text300')}</a>
                            <div className="detail-asic-section-asic-order-price-trade-in">
                                <p>{t('text301')}</p>
                                <div className="detail-asic-section-asic-order-price-trade-in-text">
                                    <h4>{t('text302')}</h4>
                                    <span>{t('text303')}</span>
                                </div>
                            </div>
                        </div>

                        <div className="detail-asic-section-asic-order-price-description">
                            <p><span>*</span>{t('text304')}</p>
                            <p><span>*</span>{t('text305')}</p>
                        </div>
                    </div>

                </div>

                <div className="detail-asic-section-top-container-properties main-padding">
                    
                    <div className="detail-asic-section-top-container-properties-product-tabs">
                        <div className="detail-asic-section-top-container-properties-product-tabs-buttons">
                            <button
                            className={activeTab === "characteristics" ? "tab-active" : ""}
                            onClick={() => setActiveTab("characteristics")}
                            >
                            {t('text294')}
                            </button>

                            <button
                            className={activeTab === "description" ? "tab-active" : ""}
                            onClick={() => setActiveTab("description")}
                            >
                            {t('text306')}
                            </button>

                            <button
                            className={activeTab === "delivery" ? "tab-active" : ""}
                            onClick={() => setActiveTab("delivery")}
                            >
                            {t('text307')}
                            </button>

                            <button
                            className={activeTab === "pay-way" ? "tab-active pay-way-media" : "pay-way-media"}
                            onClick={() => setActiveTab("pay-way")}
                            >
                            {t('text308')}
                            </button>
                        </div>

                        <div className="detail-asic-section-top-container-properties-product-tabs-content">
                            {activeTab === "characteristics" && (
                            <div className='detail-asic-section-top-container-properties-product-tabs-content-characteristics detail-asic-section-tabs-content'>

                                <div className="detail-asic-section-asic-info-properties-con">
                                    <span>{t('text295')}</span>
                                    <p></p>
                                    <span>{asic.coin.code}</span>
                                </div>

                                <div className="detail-asic-section-asic-info-properties-con">
                                    <span>{t('text298')}</span>
                                    <p></p>
                                    <span>{asic.cooling ? 'Воздушное' : 'Водяное'}</span>
                                </div>

                                <div className="detail-asic-section-asic-info-properties-con">
                                    <span>{t('text296')}</span>
                                    <p></p>
                                    <span>{asic.algo.name}</span>
                                </div>
                                
                                <div className="detail-asic-section-asic-info-properties-con">
                                    <span>{t('text299')}</span>
                                    <p></p>
                                    <span>{asic.size}</span>
                                </div>
                                
                                <div className="detail-asic-section-asic-info-properties-con">
                                    <span>{t('text297')}</span>
                                    <p></p>
                                    <span>{asic.power} W</span>
                                </div>
                            </div>
                            )}

                            {activeTab === "description" && (                                   
                                <div className='detail-asic-section-tabs-content detail-asic-section-tabs-content-description'>
                                    {asic.description.map((pr) => (
                                        <div key={pr.id}>
                                            {pr.name && <h1>{pr.name}</h1>}

                                            {pr.paragraphs.map((paragraph) => (
                                                <p key={paragraph.id}>{paragraph.text}</p>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === "delivery" && (
                            <div className='detail-asic-section-tabs-content'>
                                <p>{t('text309')}</p>
                            </div>
                            )}

                            {activeTab === "pay-way" && (
                            <div className='detail-asic-section-tabs-content detail-asic-section-tabs-content-pay-way'>
                                <h3>{t('text310')}</h3>
                                <p>{t('text311')}</p>

                                <h3>{t('text312')}</h3>
                                <p>{t('text313')}</p>

                                <h3>{t('text314')}</h3>
                                <p>{t('text315')}</p>

                                <h3>{t('text316')}</h3>
                                <p>{t('text317')}</p>
                            </div>
                            )}
                        </div>
                        </div>

                </div>

                <Reviews />

                <UnderAsic />

            </section>
        </>
    )
}

export default DetailAsic