import { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem('isLoggedIn') === 'true'
    );

    const login = () => {
        setIsLoggedIn(true);
        localStorage.setItem('login', 'true');
    };

    const logout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem('login', 'false');
    };   

    return (
        <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
            {children}
        </AuthContext.Provider>    
    );
};