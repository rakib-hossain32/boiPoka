import React from 'react';
import { HashLoader } from 'react-spinners';

const LoadingSpinner = () => {
    return (
        <div className=' flex justify-center items-center min-h-[calc(100vh-278px)]'>
            <HashLoader color='#61b9e5'/>
        </div>
    );
};

export default LoadingSpinner;