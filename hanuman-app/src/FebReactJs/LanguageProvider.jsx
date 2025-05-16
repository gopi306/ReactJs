import React, { createContext, useState } from 'react';

// Create a Context for language
const LanguageContext = createContext();

// Create a LanguageProvider component
const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en'); // Default language is English

    const changeLanguage = (lang) => {
        setLanguage(lang);
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

// Export the LanguageProvider and LanguageContext
export { LanguageProvider, LanguageContext };