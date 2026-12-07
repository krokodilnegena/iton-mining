import { useState, useLayoutEffect, useRef, useEffect, useContext } from 'react'

import { Routes, Route, useLocation } from 'react-router-dom'

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from "gsap/ScrollSmoother";

import Catalog from './pages/Catalog/Catalog'
import DetailAsic from './pages/DetailAsic/DetailAsic'
import Logistic from './pages/Logistic/Logistic'
import AboutUs from './pages/AboutUs/AboutUs'
import Calculator from './pages/Calculator/Calculator';
import Lising from './pages/Lising/Lising';
import Guarantee from './pages/Guarantee/Guarantee';
import DeliveryAndPayment from './pages/DeliveryAndPayment/DeliveryAndPayment';
import Contact from './pages/Contact/Contact';
import TradeIn from './pages/TradeIn/TradeIn';
import Privacy from './pages/Privacy/Privacy';
import PrivacyCookie from './pages/PrivacyCookie/PrivacyCookie';
import Home from './pages/Home/Home';

import Header from './widgets/Header/Header'
import MobileMenu from './widgets/MobileMenu/MobileMenu';
import Footer from './widgets/Footer/Footer'

import TopSpace from './widgets/TopSpace/TopSpace'

import { OnTop } from './fitch/onTop';

import { getRates } from './api/shopApi';

import { useOpenMenu } from './context/MenuOpenContext';

import './App.css'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);


function App() {
    const wrapper = useRef(null);
    const content = useRef(null);

    const { pathname } = useLocation();

    const [rates, setRates] = useState(null);
    const [ratesLoading, setRatesLoading] = useState(true);

    const { openMenu } = useOpenMenu()


    useEffect(() => {
        const loadRates = async () => {
            try {
                const data = await getRates();
                setRates(data);
            } catch (err) {
                console.error('Ошибка при загрузке', err);
            } finally {
                setRatesLoading(false);
            }
        };

        loadRates();
    }, []);


    useLayoutEffect(() => {
        window.history.scrollRestoration = "manual";

        ScrollTrigger.clearScrollMemory("manual");

        const smoother = ScrollSmoother.create({
            wrapper: wrapper.current,
            content: content.current,
            smooth: 1,
            effects: true,
            speed: 1,
        });

        return () => {
            smoother.kill();
        };
    }, []);


    useLayoutEffect(() => {
        const smoother = ScrollSmoother.get();

        if (!smoother) return;

        ScrollTrigger.clearScrollMemory("manual");

        // сначала наверх
        smoother.scrollTop(0);

        requestAnimationFrame(() => {
            smoother.effects("[data-speed], [data-lag]");

            // потом пересчёт ScrollTrigger
            ScrollTrigger.refresh(true);
        });

    }, [pathname]);


    return (
        <>
            <Header />
            <MobileMenu />

            <section ref={wrapper} className="wrapper">
                <section ref={content} className="container-section">
                    <TopSpace />
                    
                    <Routes>
                        <Route path="/" element={<Home />} />

                        <Route path="/catalog" element={<Catalog />} />
                        <Route path="/catalog/:slug" element={<DetailAsic />} />
                        <Route path="/logistics" element={<Logistic />} />
                        <Route path="/about" element={<AboutUs />} />
                        <Route path="/calculator" element={<Calculator rates={rates} ratesLoading={ratesLoading} />} />
                        <Route path="/leasing" element={<Lising />} />
                        <Route path="/guarantee" element={<Guarantee />} />
                        <Route path="/delivery-and-payment" element={<DeliveryAndPayment />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/trade-in" element={<TradeIn />} />
                        <Route path="/privacy" element={<Privacy />} />
                        <Route path="/privacy-cookie" element={<PrivacyCookie />} />
                    </Routes>

                    <Footer />
                </section>
            </section>
        </>
    );
}

export default App
