import './Catalog.css'
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AsicList, AsicCount } from "../../api/shopApi";
import DefaultTitle from '../../shared/DefaultTitle/DefaultTitle';
import AsicCard from './ui/AsicCard/AsicCard';
import UnderAsic from '../../widgets/UnderAsic/UnderAsic';
import AsicFilters from '../../widgets/AsicFilters/AsicFilters';
import { useLanguage } from '../../context/LanguageContext';


const Catalog = () => {
    const [list, setList] = useState([])
    const [err, setErr] = useState('')
    const [loading, setLoading] = useState(true)
    const [count, setCount] = useState('')

    const { t } = useLanguage()

    const [page, setPage] = useState(1)
    const [totalCount, setTotalCount] = useState(0)

    const PAGE_SIZE = 12

    const totalPages = Math.ceil(totalCount / PAGE_SIZE)

    const [filters, setFilters] = useState({
        brands: [],
        coins: [],
        algos: [],
        minPrice: '',
        maxPrice: '',
        ordering: '',
    })


    useEffect(() => {
        const loadAsics = async () => {
            try {
                setLoading(true)

                const result = await AsicList(filters, page)
                const asic__count = await AsicCount()

                setList(result.results)
                setTotalCount(result.count)
                setCount(asic__count)

            } catch (e) {
                console.error('ASIC ERROR:', e)
                console.error('RESPONSE:', e.response?.data)

                setErr(e.message || "Ошибка")
            } finally {
                setLoading(false)
            }
        }

        loadAsics()
    }, [filters, page])

    const updateFilters = (updater) => {
        setPage(1)

        setFilters(prev => {
            if (typeof updater === 'function') {
                return updater(prev)
            }

            return updater
        })
    }

    return(
        <div className="catalog-container">
            <section className='catalog-section main-magrin'>
                <DefaultTitle text={t('text236')} data={count.asic_count}/>
                
                <div className="catalog-section-container">

                    <div className="catalog-section-container-left-side">
                        <AsicFilters filters={filters} setFilters={updateFilters}/>
                    </div>

                    <div className="catalog-section-container-right-side">

                        <div className="catalog-section-container-right-side-top-filters">
                            <button
                                type="button"
                                onClick={() =>
                                    updateFilters(prev => ({
                                        ...prev,
                                        ordering: 'price'
                                    }))
                                }
                                className={
                                    filters.ordering === 'price'
                                        ? 'catalog-sort-button catalog-sort-button-active font-size-0-45'
                                        : 'catalog-sort-button font-size-0-45'
                                }
                            >
                                {t('text232')}
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    updateFilters(prev => ({
                                        ...prev,
                                        ordering: '-price'
                                    }))
                                }
                                className={
                                    filters.ordering === '-price'
                                        ? 'catalog-sort-button catalog-sort-button-active font-size-0-45'
                                        : 'catalog-sort-button font-size-0-45'
                                }
                            >
                                {t('text233')}
                            </button>
                        </div>

                        {list.length === 0
                            ?
                                <div className="catalog-section-container-right-side-asic-list-nothing">
                                    <h1 className='title-font-family font-size-1'>{t('text234')}</h1>
                                    <p className='font-size-0-5'>{t('text235')}</p>
                                </div>
                            :
                                <div className="catalog-section-container-right-side-asic-list">

                                    {list.map((item) => (
                                        <AsicCard 
                                            key={item.id}  
                                            name={item.name}
                                            power={item.power}
                                            coin={item.coin.code}
                                            price={item.price}
                                            image={item.image}
                                            slug={item.slug}
                                        />
                                    ))}

                                </div>
                        }

                        <div className="catalog-section-container-right-side-pagination">
                            {totalPages > 1 && (
                                <div className="catalog-section-container-right-side-pagination-con">

                                    <button
                                        type="button"
                                        className='font-size-0-5'
                                        disabled={page === 1}
                                        onClick={() => setPage(prev => prev - 1)}
                                    >
                                        ←
                                    </button>

                                    {Array.from(
                                        { length: totalPages },
                                        (_, index) => index + 1
                                    ).map(pageNumber => (
                                        <button
                                            type="button"
                                            key={pageNumber}
                                            onClick={() => setPage(pageNumber)}
                                            className={
                                                page === pageNumber
                                                    ? 'catalog-pagination-button catalog-pagination-button-active font-size-0-5'
                                                    : 'catalog-pagination-button font-size-0-5'
                                            }
                                        >
                                            {pageNumber}
                                        </button>
                                    ))}

                                    <button
                                        type="button"
                                        className='font-size-0-5'
                                        disabled={page === totalPages}
                                        onClick={() => setPage(prev => prev + 1)}
                                    >
                                        →
                                    </button>

                                </div>
                            )}
                        </div>

                    </div>

                </div>

                
            </section>
            <UnderAsic />
        </div>
    )
}

export default Catalog