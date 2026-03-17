import React from 'react';

const AlertButton = () => {
    const handleClick = () => {
        alert(`Click Me!`);
    }
    return (
        <button onClick={handleClick}> Click me</button>
    );
}
export default AlertButton;