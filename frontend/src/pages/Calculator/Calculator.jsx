import './Calculator.css'
import { useEffect, useMemo, useState } from "react";
import { Link } from 'react-router-dom';

import DefaultTitle from '../../shared/DefaultTitle/DefaultTitle';

import {
    getAsicCalculatorList,
    getAsicIncome
} from '../../api/shopApi';

import { useLanguage } from '../../context/LanguageContext';


const Calculator = ( {rates, ratesLoading} ) => {
    const { t } = useLanguage()

    const [asics, setAsics] = useState([]);
    const [topAsics, setTopAsics] = useState([])
    const [selectedSlug, setSelectedSlug] = useState("");

    const [selectCurrency, setSelectCurrency] = useState(false)
    const [isAsicOpen, setIsAsicOpen] = useState(false)

    const [income, setIncome] = useState(null);

    const [electricityPrice, setElectricityPrice] = useState(0.06);
    const [quantity, setQuantity] = useState(1);

    const [loadingAsics, setLoadingAsics] = useState(true);
    const [loadingIncome, setLoadingIncome] = useState(false);

    const [error, setError] = useState(null);


    const decreaseQuantity = () => {
        setQuantity((prev) => Math.max(1, Number(prev) - 1))
    }

    const increaseQuantity = () => {
        setQuantity((prev) => Number(prev) + 1)
    }

    const switchCurrency = () => {
        setSelectCurrency(!selectCurrency)
    }

    useEffect(() => {
        const loadAsics = async () => {
            setLoadingAsics(true);
            setError(null);

            try {

                const data = await getAsicCalculatorList()

                setAsics(data)

                const topThreeAsics = [...data]
                    .filter(asic => [1, 2, 3].includes(Number(asic.asic_profit_number)))
                    .sort((a, b) => a.asic_profit_number - b.asic_profit_number)
                    .slice(0, 3)

                setTopAsics(topThreeAsics)

                if (data.length > 0) {
                    setSelectedSlug(
                        data[0].slug
                    )
                }

            } catch (error) {

                console.error(
                    "Ошибка загрузки ASIC:",
                    error
                )

                setAsics([])
                setTopAsics([])

            } finally {

                setLoadingAsics(false)

            }
        };

        loadAsics();

    }, []);
    
    useEffect(() => {

        if (!selectedSlug) {
            return;
        }

        const loadIncome = async () => {

            setLoadingIncome(true);
            setError(null);

            try {

                const data = await getAsicIncome(
                    selectedSlug
                );

                console.log(
                    "ASIC INCOME:",
                    data
                );

                setIncome(data);

            } catch (error) {

                console.error(
                    "Ошибка получения доходности:",
                    error
                );

                setIncome(null);

                setError(
                    "Не удалось получить доходность ASIC"
                );

            } finally {

                setLoadingIncome(false);

            }
        };

        loadIncome();

    }, [selectedSlug]);

    const selectedAsic = useMemo(() => {
        return asics.find(
            (asic) => asic.slug === selectedSlug
        );
    }, [asics, selectedSlug]);

    const calculation = useMemo(() => {
        if (!selectedAsic || !income) {
            return null;
        }

        const count = Number(quantity) || 0;

        const electricity =
            Number(electricityPrice) || 0;

        const incomeUsdOne = Number(
            income.income_day.usd
        );

        const incomeUahOne = Number(
            income.income_day.uah
        );

        const powerW = Number(
            selectedAsic.power
        );

        const asicPrice = Number(
            selectedAsic.price
        );


        // ---------------------------------
        // USD -> UAH
        // ---------------------------------

        const usdUahRate =
            incomeUsdOne > 0
                ? incomeUahOne / incomeUsdOne
                : 0;


        // ---------------------------------
        // Доход без электричества
        // ---------------------------------

        const grossUsdDay =
            incomeUsdOne * count;

        const grossUahDay =
            incomeUahOne * count;


        // ---------------------------------
        // Электричество
        // ---------------------------------

        const powerKw =
            powerW / 1000;

        const kwhDayOne =
            powerKw * 24;

        const totalKwhDay =
            kwhDayOne * count;


        // ---------------------------------
        // Цена электричества
        // ---------------------------------

        const electricityUsdDay =
            totalKwhDay * electricity;

        const electricityUahDay =
            electricityUsdDay * usdUahRate;


        // ---------------------------------
        // Чистая прибыль
        // ---------------------------------

        const netUsdDay =
            grossUsdDay - electricityUsdDay;

        const netUahDay =
            grossUahDay - electricityUahDay;


        // ---------------------------------
        // Стоимость всех ASIC
        // ---------------------------------

        const totalInvestment =
            asicPrice * count;


        // ---------------------------------
        // Окупаемость без электричества
        // ---------------------------------

        const paybackWithoutElectricityDays =
            grossUsdDay > 0
                ? totalInvestment / grossUsdDay
                : null;


        // ---------------------------------
        // Окупаемость с электричеством
        // ---------------------------------

        const paybackWithElectricityDays =
            netUsdDay > 0
                ? totalInvestment / netUsdDay
                : null;


        return {
            count,

            grossUsdDay,
            grossUahDay,

            totalKwhDay,

            electricityUsdDay,
            electricityUahDay,

            netUsdDay,
            netUahDay,

            totalInvestment,

            paybackWithoutElectricityDays,
            paybackWithElectricityDays,
        };

    }, [
        selectedAsic,
        income,
        quantity,
        electricityPrice,
    ]);

    const money = (value) => {
        return Number(value).toFixed(2);
    };


    const daysToMonths = (days) => {
        if (!days) {
            return null;
        }

        return days / 30.44;
    };

    if (loadingAsics) {
        return (
            <div className='main-padding'>
                {t('text398')}
            </div>
        );
    }

    if (error) {
        return (
            <section className='calculator-page main-padding'>

                <DefaultTitle text="Калькулятор майнинга"/>

                <p>{t('text399')}</p>

            </section>
        )
    }

    return (
        <section className="calculator-page main-padding">

            <DefaultTitle text={t('text400')}/>


            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            <div className="calculator-page-container">

                <div className="calculator-page-left ">
                    {/* ASIC */}

                    <div className={!isAsicOpen ? "calculator-page-left-field" : "calculator-page-left-field-open"}>

                        <div className="custom-select ">

                            <div 
                                className={isAsicOpen ? "custom-select__selected custom-select__selected-open" : "custom-select__selected"}
                                onClick={() => setIsAsicOpen(!isAsicOpen)}
                            >
                                    <span className='font-size-0-6'>
                                        {selectedAsic
                                            ? selectedAsic.mini_name
                                            : t('text401')
                                        }
                                    </span>

                                    <span className='custom-select__selected-arrow'>
                                        {isAsicOpen 
                                            ? 
                                                <svg width="38" height="24" viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M3 20.2427L19 4.24268L35 20.2427" stroke="black" stroke-width="5" stroke-linecap="round"/>
                                                </svg>
                                            : 
                                                <svg width="38" height="24" viewBox="0 0 38 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M35 3L19 19L3 3" stroke="black" stroke-width="5" stroke-linecap="round"/>
                                                </svg>
                                        }
                                    </span>
                            </div>


                                {isAsicOpen && (
                                    <div className="custom-select__dropdown">

                                        {asics.map((asic) => (
                                            <div
                                                key={asic.id}
                                                className={`
                                                    custom-select__option font-size-0-6
                                                    ${
                                                        selectedSlug === asic.slug
                                                            ? 'active'
                                                            : ''
                                                    }
                                                `}
                                                onClick={() => {
                                                    setSelectedSlug(asic.slug)
                                                    setIsAsicOpen(false)
                                                }}
                                            >
                                                <div className="custom-select__option-img-con">
                                                    <img src={asic.image} alt="" />
                                                </div>
                                                <p>{asic.mini_name}</p>
                                            </div>
                                        ))}

                                    </div>
                                )}

                            </div>
                    </div>


                    {!isAsicOpen 
                        ? 
                            <>
                                {/* Стоимость */}
                                <div className="grid-calc-field grid-calc-field-elec">
                                    <label className='font-size-0-5'>
                                        {t('text402')} $
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={selectedAsic.price}
                                        disabled
                                        className='font-size-0-56'
                                        onChange={(e) =>
                                            setElectricityPrice(
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                {/* Потребление */}
                                <div className="grid-calc-field grid-calc-field-elec">
                                    <label className='font-size-0-5'>
                                        {t('text403')} W
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={selectedAsic.power}
                                        disabled
                                        className='font-size-0-56'
                                        onChange={(e) =>
                                            setElectricityPrice(
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                {/* Электричество */}
                                <div className="grid-calc-field grid-calc-field-elec">
                                    <label className='font-size-0-5'>
                                        {t('text404')} ₴
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={electricityPrice}
                                        className='font-size-0-56'
                                        onChange={(e) =>
                                            setElectricityPrice(
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>

                                {/* Количество */}

                                <div className="grid-calc-field grid-calc-field-quantity">
                                    <label className='font-size-0-5'>
                                        {t('text405')}
                                    </label>

                                    <div className="grid-calc-field-input-con">

                                        <button
                                            className='font-size-0-56 grid-calc-field-input-con-btn-left'
                                            type="button"
                                            onClick={decreaseQuantity}
                                        >
                                            -
                                        </button>

                                        <input
                                            className='font-size-0-56'
                                            type="number"
                                            min="1"
                                            value={quantity}
                                            onChange={(e) =>
                                                setQuantity(e.target.value)
                                            }
                                        />

                                        <button
                                            className='font-size-0-56 grid-calc-field-input-con-btn-right'
                                            type="button"
                                            onClick={increaseQuantity}
                                        >
                                            +
                                        </button>

                                    </div>
                                </div>

                                <div className="top-three-profit-asics">
                                    <h1 className='font-size-0-8'>{t('text406')}</h1>

                                    <div className="top-three-profit-asics-con">
                                        {topAsics.map((asic) => (
                                            <Link to={`/catalog/${asic.slug}`} className='top-three-profit-asics-con-item' key={asic.id}>
                                                <img src={asic.image} alt="" />
                                                <p className='font-size-0-6'>{asic.name}</p>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </>
                        : 
                            null
                    }

                </div>

                <div className="calculator-page-right">

                    <div className="calculator-page-right-rates">
                        <p className='font-size-0-56'>{t('text407')}: <span className='calculator-page-right-rates-currency'>{Number(rates?.BTC_USD).toLocaleString('ru-RU')} USD</span></p>
                        <p className='font-size-0-56'>{t('text408')}: <span className='calculator-page-right-rates-currency'>{Number(rates?.USD_UAH).toFixed(2)} ₴</span></p>
                    </div>

                    <div className="calculator-page-right-container">

                        <div className="calculator-page-right-container-switch">
                            
                            <h2 className='font-size-1'>{t('text409')}</h2>

                            <div onClick={switchCurrency} className={!selectCurrency ? 'calculator-page-right-container-switch-btn' : 'calculator-page-right-container-switch-btn calculator-page-right-container-switch-btn-uah'}>
                                <p className={!selectCurrency ? 'font-size-0-6 calculator-page-right-container-switch-btn-white' : 'font-size-0-6'}>$</p>
                                <p className={selectCurrency ? 'font-size-0-6 calculator-page-right-container-switch-btn-white' : 'font-size-0-6'}>₴</p>
                            </div>

                        </div>

                        <div className="calculator-page-right-item">
                            <p><span>{t('text410')}: </span> <span>{quantity} шт</span></p>
                            <p>
                                <span>{t('text411')}: </span> 
                                {!selectCurrency
                                    ?
                                        <span>{(selectedAsic.price * quantity).toLocaleString('ru-RU')} $</span> 
                                    :
                                        <span>{Math.floor(selectedAsic.price * quantity * rates?.USD_UAH).toLocaleString('ru-RU')} ₴</span>
                                }                              
                            </p>
                            <p><span>{t('text412')}: </span> <span>{(selectedAsic.power * quantity).toLocaleString('ru-RU')}</span> W</p>
                            <p><span>{t('text413')}: </span> <span>{(selectedAsic.hash * quantity).toLocaleString('ru-RU')} {selectedAsic.hash_unit}</span></p>
                        </div>

                        <div className="calculator-page-right-item">
                            <h2 className='font-size-0-7'>{t('text414')}</h2>
                            <p>
                                {t('text415')}:{' '}
                                    {calculation 
                                        ?
                                            !selectCurrency 
                                                ? `${Number(calculation.grossUsdDay).toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2})} $` 
                                                : `${Number(calculation.grossUahDay).toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2})} ₴`
                                        :
                                            '-'
                                    } 
                            </p>
                            <p>
                                {t('text416')}:{' '} 
                                    {calculation 
                                        ?
                                            !selectCurrency
                                                ? `${Number(calculation.grossUsdDay * 30).toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2})} $`
                                                : `${Number(calculation.grossUahDay * 30).toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2})} ₴`
                                        :
                                            '-'
                                    }
                            </p>
                            <p>
                                {t('text417')}: ≈{' '}  
                                    {calculation 
                                        ?
                                            `${Number(daysToMonths(calculation.paybackWithoutElectricityDays)).toFixed(1)} мес.`
                                        :
                                            '- мес.'
                                    }
                            </p>
                        </div>

                        <div className="calculator-page-right-item">
                            <h2 className='font-size-0-7'>{t('text418')}Доход с учётом электроэнергии</h2>
                            <p>
                                {t('text415')}:{' '}
                                    {calculation 
                                        ?
                                            !selectCurrency 
                                                ? `${Number(calculation.netUsdDay).toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2})} $` 
                                                : `${Number(calculation.netUahDay).toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2})} ₴`
                                        :
                                            '-'
                                    } 
                            </p>
                            <p>
                                {t('text416')}:{' '} 
                                    {calculation 
                                        ?
                                            !selectCurrency
                                                ? `${Number(calculation.netUsdDay * 30).toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2})} $`
                                                : `${Number(calculation.netUahDay * 30).toLocaleString('ru-RU', {minimumFractionDigits: 2, maximumFractionDigits: 2})} ₴`
                                        :
                                            '-'
                                    }
                            </p>
                            <p>
                                {t('text417')}: ≈{' '}  
                                    {calculation 
                                        ?
                                            `${Number(daysToMonths(calculation.paybackWithElectricityDays)).toFixed(1)} мес.`
                                        :
                                            '- мес.'
                                    }
                            </p>
                        </div>

                    </div>

                    <p className='calculator-page-right-bottom-description font-size-0-5'>{t('text418')}</p>

                </div>

            </div>


            <div className="calculator-page-descriptions">

                <div className="calculator-page-description-container">

                    <div className="calculator-page-description-container-item">
                        <h1 className='font-size-0-9'>{t('text419')}</h1>

                        <p className='font-size-0-56'>
                            {t('text420')}
                        </p>
                    </div>

                    <div className="calculator-page-description-container-item">
                        <h1 className='font-size-0-9'>{t('text421')}</h1>

                        <ul>
                            <li className='font-size-0-56'>{t('text422')};</li>
                            <li className='font-size-0-56'>{t('text423')};</li>
                            <li className='font-size-0-56'>{t('text424')};</li>
                            <li className='font-size-0-56'>{t('text425')};</li>
                            <li className='font-size-0-56'>{t('text426')};</li>
                            <li className='font-size-0-56'>{t('text427')}</li>
                        </ul>

                    </div>

                    <div className="calculator-page-description-container-item">
                        <h1 className='font-size-0-9'>{t('text428')}</h1>

                        <p className='font-size-0-56'>
                            {t('text429')}
                        </p>
                    </div>
                
                </div>  
                
                <div className="calculator-page-questions-container">

                    <h1 className='font-size-0-9'>{t('text430')}</h1>

                    <div className="calculator-page-questions-container-con">

                        <div className="calculator-page-questions-container-con-item">
                            <h1 className='font-size-0-56'>{t('text431')}</h1>
                            <p className='font-size-0-5'>{t('text432')}</p>
                        </div>

                        <div className="calculator-page-questions-container-con-item">
                            <h1 className='font-size-0-56'>{t('text433')}</h1>
                            <p className='font-size-0-5'>{t('text434')}</p>
                        </div>

                        <div className="calculator-page-questions-container-con-item">
                            <h1 className='font-size-0-56'>{t('text435')}</h1>
                            <p className='font-size-0-5'>{t('text436')}</p>
                        </div>

                        <div className="calculator-page-questions-container-con-item">
                            <h1 className='font-size-0-56'>{t('text437')}</h1>
                            <p className='font-size-0-5'>{t('text438')}</p>
                        </div>

                        <div className="calculator-page-questions-container-con-item">
                            <h1 className='font-size-0-56'>{t('text439')}</h1>
                            <p className='font-size-0-5'>{t('text440')}</p>
                        </div>

                        <div className="calculator-page-questions-container-con-item">
                            <h1 className='font-size-0-56'>{t('text441')}</h1>
                            <p className='font-size-0-5'>{t('text442')}</p>
                        </div>

                    </div>
                </div>             

            </div>


        </section>
    )
}

export default Calculator