import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const About = () => {
    const [showURL, setShowURL] = useState(false);
    const location = useLocation();
    const currentURL = 
`${window.location.protocol}//${window.location.host}${location.pathname}${location.search}${location.hash}`;

    const handleButtonClick = () => {
        setShowURL(true);
    };

    return (
        <div>
            <h2>
                Get current URL
                using useLocation hook
            </h2>
            <button onClick={handleButtonClick}>
                Show Current URL
            </button>
            {showURL && (
                <h3>
                    <p>Current URL: {currentURL}</p>
                </h3>
            )}
        </div>
    );
};

export default About;