import { useContext, createContext, useState } from "react";


const OpenMenuContext = createContext()


export const OpenMenuProvider = ({ children }) => {
    const [openMenu, setOpenMenu] = useState(false)


    const toggleOpenMenu = () => {
        setOpenMenu(!openMenu)
    }

    return (
        <OpenMenuContext.Provider value={{openMenu, toggleOpenMenu}}>
            {children}
        </OpenMenuContext.Provider>
    )
}


export const useOpenMenu = () => {
    return useContext(OpenMenuContext)
}