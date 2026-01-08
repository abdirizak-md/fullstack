import { createContext, useContext, useEffect, useState } from "react";

const userContext = createContext(null);

export const UserProvider = ({children}) => {
    const [user, setUser] = useState(null);

    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('expirationTmime');
        setUser(null);
    }


    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const expireDate = localStorage.getItem('expirationTime');

        if (storedUser && expireDate) {
            const currentTime = new Date().getTime();

            if (currentTime < parseInt(expireDate)) {
                setUser(JSON.parse(storedUser))
            }
        } else {
            logout();
        }
    }, []);

    const login = (userData, expiresIn) => {

        const expirationTime = new Date().getTime() + expiresIn * 1000;

        localStorage.setItem('expirationTime', expirationTime.toString());
        localStorage.setItem('user', JSON.stringify(userData));

        setUser(userData);
    }


    return(
        <userContext.Provider value={{user, setUser, login, logout}}>
            {children}
        </userContext.Provider>
    )
}

export const useUser = () => {
    return useContext(userContext);
}


export default userContext;