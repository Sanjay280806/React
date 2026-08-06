import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Header } from '../../components/Header';
//import { products } from '../../data/products';
import { ProductsGrid } from './ProductGrid';
import { API_URL } from "../../config.js";
import './HomePage.css';
export function HomePage({ cart  , loadCart }) {
    const [products, setProducts] = useState([]); //[] - starting value
    const [searchParams] = useSearchParams();
    const search = searchParams.get('search');
    useEffect(() => {
        const getHomeData = async () => {
            const urlPath = search ? `${API_URL}/api/products?search=${search}` : `${API_URL}/api/products`;
            const response = await axios.get(urlPath);
            setProducts(response.data);

        };
        getHomeData();
    }, [search]); // [] -dependency array

    // fetch('http://localhost:3000/api/products')
    //     .then((response) => {
    //         return response.json();
    //     })
    //     .then((data) => {
    //         console.log(data);
    //     });

    return (
        <>
            <title>Ecommerce Project</title>
            <link rel="icon" href="/images/home-favicon.png" />

            <Header cart={cart} />


            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart} />

            </div>
        </>


    );

}