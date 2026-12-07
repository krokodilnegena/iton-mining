import { useState, useContext, createContext } from "react";
import { translations } from "../translations";


const LanguageContext = createContext()


export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(
        localStorage.getItem('language') || 'ru'
    )

    const changeLanguage = (lang) => {
        setLanguage(lang)
        localStorage.setItem('language', lang)
    }

    const t = (path) => {
        const keys = path.split('.');

        return keys.reduce(
            (obj, key) => obj?.[key],
            translations[language]
        ) ?? path;
    };


    return (
        <LanguageContext.Provider
            value={{
                language,
                changeLanguage,
                t,
            }}
        >
            {children}
        </LanguageContext.Provider>
    )
}


export const useLanguage = () => {
    return useContext(LanguageContext)
}