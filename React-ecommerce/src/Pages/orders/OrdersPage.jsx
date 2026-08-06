import axios from 'axios';
import { useEffect, useState } from 'react';
import { API_URL } from "../../config.js";
import './OrdersPage.css'
import { Header } from '../../components/Header.jsx';
import { OrdersGrid } from './OrdersGrid';
export function OrdersPage({ cart , loadCart}) {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const getOrdersData = async () => {
        const response = await axios.get(`${API_URL}/api/orders?expand=products`)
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