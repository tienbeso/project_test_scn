import React from 'react';
const InlineEvent = () => {
    const logMessage = (message) => {
        console.log(message);
    }
    return (
        <div>
            <button onClick={() => { logMessage("Hành động 1") }}>
                Nút 1
            </button>

            <button onClick={() => { logMessage("Hành động 2") }}>
                Nút 2
            </button>
        </div>
    );
}

export default InlineEvent;
