import { orders } from "../data/orders.js";
import { getProduct, loadProducts, products } from "../data/products.js";
loadProducts(renderTracking);
export function renderTracking(){
    const url=new URL(window.location.href);
    const orderId=url.searchParams.get('orderId')
    const productId=url.searchParams.get('productId')
    console.log(orderId)
    console.log(productId)
    let renderTrackingHTML='';
    orders.forEach((order)=>{
        if(orderId===order.id){

            order.products.forEach((productItem)=>{
                if(productItem.productId===productId){
                    
                        const orderArivalTime=new Date(productItem.estimatedDeliveryTime);
                        const formattArivalDate = orderArivalTime.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
                        const productInfo=getProduct(productItem.productId)
                        renderTrackingHTML+=`
                    
                        <div class="order-tracking">
                            <a class="back-to-orders-link link-primary" href="orders.html">
                            View all orders
                            </a>

                            <div class="delivery-date">
                            ${formattArivalDate}
                            </div>

                            <div class="product-info">
                            ${productInfo.name}
                            </div>

                            <div class="product-info">
                            Quantity: ${productItem.quantity}
                            </div>

                            <img class="product-image" src="${productInfo.image}">

                            <div class="progress-labels-container">
                            <div class="progress-label current-status">
                                Preparing
                            </div>
                            <div class="progress-label ">
                                Shipped
                            </div>
                            <div class="progress-label">
                                Delivered
                            </div>
                            </div>

                            <div class="progress-bar-container">
                            <div class="progress-bar"></div>
                            </div>
                        </div>
                        
                        `
                }
                
        })
        
        }
        
    })
    

    document.querySelector('.js-main').innerHTML=renderTrackingHTML;



}