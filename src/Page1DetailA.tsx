import React from 'react'
import {useLocation}from "react-router-dom"

 const Page1DetailA: React.FC = () => {
    const location = useLocation();
    const receivedState = location.state;
    console.log(receivedState)
    
    return (
        <div>
            <h1>Page1DetailAページです</h1>
        </div>
    );
};

export default Page1DetailA;