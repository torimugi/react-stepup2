import React from 'react'
import Page1DetailA from './Page1DetailA'
import { Link } from 'react-router-dom'

 const Page1: React.FC = () => {
    return (
        <div>
            <h1>Page1ページです</h1>
            <Link to="/page1/detailA">Page1DetailA</Link>
            <br />
            <Link to="/page1/detailB">Page1DetailB</Link>
        </div>
    );
};

export default Page1;