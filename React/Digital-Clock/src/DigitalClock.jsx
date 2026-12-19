import React, { useState, useEffect } from 'react'

function DigitalClock() {
    const [time, setTime] = useState(new Date());
    const [showSeconds, setShowSeconds] = useState(true);
    
    useEffect(() => {
        //After 1 sec it will update 
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);
          // After each 1 sec we will unmount and clean the function-stop is from running and free up the memory
        return () => clearInterval(intervalId);
    }, []);

    function formatTime(date) {
        let hours = String(date.getHours());
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        const meridiem = hours >= 12 ? 'PM' : 'AM';

        hours = String(hours % 12 || 12).padStart(2, '0');
        
        return `${hours}:${minutes}${showSeconds ? ':' + seconds : ''} ${meridiem}`;
    }

    function formatDate(date) {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return date.toLocaleDateString('en-US', options);
    }

    function getTimeZone() {
        return Intl.DateTimeFormat().resolvedOptions().timeZone;
    }

    return (
        <div className="clock-container">
            <div className="clock">
                <div className="time">{formatTime(time)}</div>
                <div className="date">{formatDate(time)}</div>
                <div className="timezone">Time Zone: {getTimeZone()}</div>
                <button 
                    className="toggle-seconds"
                    onClick={() => setShowSeconds(!showSeconds)}
                >
                    {showSeconds ? 'Hide' : 'Show'} Seconds
                </button>
            </div>
        </div>
    )
}

export default DigitalClock