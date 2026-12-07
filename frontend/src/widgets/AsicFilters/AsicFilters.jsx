import './AsicFilters.css'
import { useState, useEffect } from 'react'

import {
    CatalogFilter,
    MinMaxAsicPrice
} from '../../api/shopApi'
import { useLanguage } from '../../context/LanguageContext'


const MIN_PRICE_GAP = 700


const AsicFilters = ({ filters, setFilters }) => {

    const { t } = useLanguage()

    const [catalogFilters, setCatalogFilters] = useState({
        brands: [],
        coins: [],
        algos: [],
    })

    const [priceRange, setPriceRange] = useState(null)

    const [localPrice, setLocalPrice] = useState(null)

    const [openFilter, setOpenFilter] = useState(false)

    const [isMobile, setIsMobile] = useState(
        window.innerWidth <= 1280
    );


    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 1280);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const toggleOpenFilter = () => {
        setOpenFilter(!openFilter)
    }

    // Загружаем фильтры и диапазон цен
    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await CatalogFilter()
                const minmax = await MinMaxAsicPrice()

                const min = Number(minmax.min_price)
                const max = Number(minmax.max_price)

                setCatalogFilters(data)

                setPriceRange({
                    min,
                    max
                })

                setLocalPrice({
                    min,
                    max
                })

            } catch (e) {
                console.error(e)
            }
        }

        loadData()
    }, [])


    // Применить цену к filters
    const applyPriceFilter = () => {
        if (!localPrice) return

        setFilters(prev => ({
            ...prev,
            minPrice: localPrice.min,
            maxPrice: localPrice.max
        }))
    }


    // Сбросить всё
    const ResetFilters = () => {

        setFilters({
            brands: [],
            coins: [],
            algos: [],
            minPrice: '',
            maxPrice: '',
        })

        if (priceRange) {
            setLocalPrice({
                min: priceRange.min,
                max: priceRange.max
            })
        }
    }


    // Чекбоксы
    const toggleArrayFilter = (filterName, value) => {

        setFilters(prev => {

            const currentValues = prev[filterName] || []

            const isSelected = currentValues.includes(value)

            return {
                ...prev,

                [filterName]: isSelected
                    ? currentValues.filter(item => item !== value)
                    : [...currentValues, value]
            }
        })
    }


    // Пока цена не загрузилась — ничего не показываем
    if (!priceRange || !localPrice) {
        return (
            <section className="catalog-filters">

                <div className="catalog-filters-title">
                    <p className='font-size-0-6 not-media-filter-btn'>{t('text237')}</p>
                    <p className="font-size-0-8 media-filter-btn">{t('text237')}</p>

                    <span
                        onClick={ResetFilters}
                        className="font-size-0-5"
                    >
                        {t('text238')}
                    </span>
                </div>

            </section>
        )
    }


    return (
        <section className={!openFilter ? "catalog-filters catalog-filters-media" : "catalog-filters"}>

            <div className="catalog-filters-title">

                <p>
                    <p className='font-size-0-6 not-media-filter-btn'>{t('text237')}</p>
                    <p onClick={() => toggleOpenFilter()} className="font-size-0-8 media-filter-btn">
                        {t('text237')}
                        <svg style={openFilter ? {rotate: '450deg'} : null} width="39" height="68" viewBox="0 0 39 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.5 64.5L34 34L3.50001 3.5" stroke="black" stroke-width="12" stroke-linecap="round"/>
                        </svg>
                    </p>
                </p>

                <span
                    onClick={ResetFilters}
                    className="font-size-0-5"
                >
                    {t('text238')}
                </span>

            </div>


            <div style={openFilter ? {maxHeight: '2000px'} : null} className={isMobile ? 'catalog-filters-conteiner catalog-filters-conteiner-mobile' : "catalog-filters-conteiner"}>


                {/* БРЕНДЫ */}

                <div className="catalog-filters-conteiner-title-con">

                    <p className='font-size-0-56'>{t('text239')}</p>

                    <div className="catalog-filters-conteiner-item catalog-filters-conteiner-item-icons">

                        {catalogFilters.brands.map(brand => (

                            <label
                                className={
                                    filters.brands.includes(brand.slug)
                                        ? 'catalog-filters-conteiner-item-checked font-size-0-5'
                                        : 'font-size-0-5'
                                }
                                key={brand.id}
                            >

                                <input
                                    type="checkbox"
                                    checked={filters.brands.includes(brand.slug)}
                                    onChange={() =>
                                        toggleArrayFilter(
                                            'brands',
                                            brand.slug
                                        )
                                    }
                                />

                                {brand.icon 
                                    ?
                                        <img
                                            src={brand.icon}
                                            alt=""
                                        />
                                    :
                                        <p>{brand.name}</p>
                                }

                            </label>

                        ))}

                    </div>

                </div>


                {/* МОНЕТЫ */}

                <div className="catalog-filters-conteiner-title-con">

                    <p className='font-size-0-56'>{t('text240')}</p>

                    <div className="catalog-filters-conteiner-item catalog-filters-conteiner-item-icons catalog-filters-conteiner-item-icons-coin">

                        {catalogFilters.coins.map(coin => (

                            <label
                                className={
                                    filters.coins.includes(coin.slug)
                                        ? 'catalog-filters-conteiner-item-checked font-size-0-5'
                                        : 'font-size-0-5'
                                }
                                key={coin.id}
                            >

                                <input
                                    type="checkbox"
                                    checked={filters.coins.includes(coin.slug)}
                                    onChange={() =>
                                        toggleArrayFilter(
                                            'coins',
                                            coin.slug
                                        )
                                    }
                                />

                                <img
                                    src={coin.icon}
                                    alt=""
                                />

                                {coin.name}

                            </label>

                        ))}

                    </div>

                </div>


                {/* АЛГОРИТМ */}

                <div className="catalog-filters-conteiner-title-con">

                    <p className='font-size-0-56'>{t('text241')}</p>

                    <div className="catalog-filters-conteiner-item catalog-filters-conteiner-item-icons">

                        {catalogFilters.algos.map(algo => (

                            <label
                                className={
                                    filters.algos.includes(algo.slug)
                                        ? 'catalog-filters-conteiner-item-checked font-size-0-5'
                                        : 'font-size-0-5'
                                }
                                key={algo.id}
                            >

                                <input
                                    type="checkbox"
                                    checked={filters.algos.includes(algo.slug)}
                                    onChange={() =>
                                        toggleArrayFilter(
                                            'algos',
                                            algo.slug
                                        )
                                    }
                                />

                                {algo.name}

                            </label>

                        ))}

                    </div>

                </div>


                {/* ЦЕНА */}

                <div className="catalog-filters-conteiner-title-con">

                    <p className='font-size-0-56'>{t('text242')} $</p>


                    <div className="price-range">

                        <div className="price-range-track" />


                        {/* MIN */}

                        <input
                            type="range"
                            min={priceRange.min}
                            max={priceRange.max - MIN_PRICE_GAP}
                            value={localPrice.min}
                            onChange={(e) => {

                                const value = Number(e.target.value)

                                setLocalPrice(prev => ({
                                    ...prev,
                                    min: Math.min(
                                        value,
                                        prev.max - MIN_PRICE_GAP
                                    )
                                }))

                            }}
                            onMouseUp={applyPriceFilter}
                            onTouchEnd={applyPriceFilter}
                        />


                        {/* MAX */}

                        <input
                            type="range"
                            min={priceRange.min + MIN_PRICE_GAP}
                            max={priceRange.max}
                            value={localPrice.max}
                            onChange={(e) => {

                                const value = Number(e.target.value)

                                setLocalPrice(prev => ({
                                    ...prev,
                                    max: Math.max(
                                        value,
                                        prev.min + MIN_PRICE_GAP
                                    )
                                }))

                            }}
                            onMouseUp={applyPriceFilter}
                            onTouchEnd={applyPriceFilter}
                        />

                    </div>


                    {/* ЧИСЛОВЫЕ ПОЛЯ */}

                    <div className="price-inputs">

                        <div className="catalog-filters-conteiner-item">

                            <input
                                type="number"
                                className='font-size-0-56'
                                placeholder="Цена от"
                                disabled
                                value={localPrice.min}
                                onChange={(e) => {

                                    let value = Number(e.target.value)

                                    if (value < priceRange.min) {
                                        value = priceRange.min
                                    }

                                    if (
                                        value >
                                        localPrice.max - MIN_PRICE_GAP
                                    ) {
                                        value =
                                            localPrice.max - MIN_PRICE_GAP
                                    }

                                    setLocalPrice(prev => ({
                                        ...prev,
                                        min: value
                                    }))

                                }}
                                onBlur={applyPriceFilter}
                            />

                        </div>


                        <div className="catalog-filters-conteiner-item catalog-filters-conteiner-item-right-input">

                            <input
                                type="number"
                                className='font-size-0-56'
                                placeholder="Цена до"
                                value={localPrice.max}
                                disabled
                                onChange={(e) => {

                                    let value = Number(e.target.value)

                                    if (value > priceRange.max) {
                                        value = priceRange.max
                                    }

                                    if (
                                        value <
                                        localPrice.min + MIN_PRICE_GAP
                                    ) {
                                        value =
                                            localPrice.min + MIN_PRICE_GAP
                                    }

                                    setLocalPrice(prev => ({
                                        ...prev,
                                        max: value
                                    }))

                                }}
                                onBlur={applyPriceFilter}
                            />

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default AsicFilters