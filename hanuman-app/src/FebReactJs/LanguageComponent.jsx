import React, { useContext } from 'react';
import { LanguageContext } from './LanguageProvider'; // Adjust the import path as necessary

const LanguageComponent = () => {
    const { language, changeLanguage } = useContext(LanguageContext);

    return (
        <div>
            <h1>Current Language: {language}</h1>
            <button onClick={() => changeLanguage('en')}>English</button>
            <button onClick={() => changeLanguage('es')}>Spanish</button>
            <button onClick={() => changeLanguage('fr')}>French</button>
        </div>
    );
};

export default LanguageComponent;