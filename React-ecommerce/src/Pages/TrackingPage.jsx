
import {Link , useParams} from 'react-router';
import {useState , useEffect} from 'react';
import axios from 'axios';
import dayjs from 'dayjs';
import { API_URL } from "../config.js";
import './TrackingPage.css';
import {Header} from '../components/Header';
export function TrackingPage({cart}) {
    const {orderId , productId} = useParams();
    const [order , SetOrder] = useState(null);

    useEffect(() =>{
        const getTrackingData = async () => {
            const response = await axios.get(`${API_URL}/api/orders/${orderId}?expand=products`);
            SetOrder(response.data);
        };
        getTrackingData();

    },[orderId]);

    if(!order){
        return null;
    }

    const orderProduct = order.products.find((orderProduct) => {
        return orderProduct.product.id === productId;
    });
    
    const totalDelivery = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
    const timePassedMs = dayjs().valueOf() - order.orderTimeMs;
    
    let deliveryPercent = (timePassedMs / totalDelivery) * 100;
    if(deliveryPercent > 100){
        deliveryPercent = 100;
    }

    const isPreparing = deliveryPercent < 33;
    const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
    const isDelivered = deliveryPercent === 100;



    return (
        <>
            <title>Tracking</title>
            <link rel = "icon" href ="/images/tracking-favicon.png" />
            <header cart = {cart}/>

            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        {deliveryPercent >= 100 ? 'Delivered On ' : 'Arriving On '}
                        {dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd , MMMM , D')}
                    </div>

                    <div className="product-info">
                        {orderProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {orderProduct.quantity}
                    </div>

                    <img className="product-image" src={orderProduct.product.image} />

                    <div className="progress-labels-container">
                        <div className={`progress-label ${isPreparing && 'current-status'}`}>
                            Preparing
                        </div>
                        <div className={`progress-label ${isShipped && 'current-status'}`}>
                            Shipped
                        </div>
                        <div className={`progress-label ${isDelivered && 'current-status'}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{width: `${deliveryPercent}%`}}></div>
                    </div>
                </div>
            </div>

        </>
    );

}