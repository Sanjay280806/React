import axios from 'axios';
import { useEffect, useState } from 'react';
import './CheckoutPage.css';
import { CheckoutHeader } from './CheckoutHeader';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';
import { API_URL } from "../../config.js";

export function CheckoutPage({ cart , loadCart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);

    useEffect(() => {
        const getCheckOutData = async () => {
            const response = await axios.get(`${API_URL}/api/delivery-options?expand=estimatedDeliveryTime`);
            setDeliveryOptions(response.data);

            
        };
        getCheckOutData();

    }, []);


    useEffect (() =>{
        const getPaymentSummary = async () =>{
            const response = await axios.get(`${API_URL}/api/payment-summary`)
            setPaymentSummary(response.data);
        };
        getPaymentSummary();


    },[cart]);


    return (
        <>
            <title>Checkout</title>
            <link rel="icon" href="/images/cart-favicon.png" />
            < CheckoutHeader cart = {cart} />


            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart = {loadCart} />


                    <PaymentSummary paymentSummary={paymentSummary} loadCart = {loadCart}/>
                </div>
            </div>
        </>

    );
}