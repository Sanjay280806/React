import axios from 'axios';
import { useEffect, useState } from 'react';

import './OrdersPage.css'
import { Header } from '../../components/Header.tsx';
import { OrdersGrid } from './OrdersGrid';
export function OrdersPage({ cart , loadCart}) {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const getOrdersData = async () => {
        const response = await axios.get('/api/orders?expand=products')
                setOrders(response.data);
        };
        getOrdersData();

    }, []);
    return (
        <>
            <title>Orders</title>
            <link rel="icon" href="/images/orders-favicon.png" />

            <Header cart={cart} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>
                <OrdersGrid orders={orders} loadCart = {loadCart}/>

            </div>
        </>
    );
}