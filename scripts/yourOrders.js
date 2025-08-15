import { addOrder, orders } from "../data/orders.js";
import { formatCurrency } from "./utils/money.js";
import { getProduct, loadProducts } from "../data/products.js";
import { addToCart } from "../data/cart.js";
import { products } from "../data/products.js";


loadProducts(renderYourOrder);

export function renderYourOrder(){
    let orderSummaryHTML='';
    orders.forEach((order)=>{
        const orderDate=new Date(order.orderTime);
        const formattedDate = orderDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
        const matchingOrder=order;
        

        orderSummaryHTML+=`
        <div class="order-container">

          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${formattedDate}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>${formatCurrency(matchingOrder.totalCostCents)}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>${matchingOrder.id}</div>
            </div>
          </div>
            `
            orders.forEach((order,i)=>{
                if(!Array.isArray(order.products)){
                    console.log(order+' buclculas la index:'+i)
                }
            })
            const productsFromOrder=matchingOrder.products;
                if(Array.isArray(productsFromOrder)){
productsFromOrder.forEach((productItem)=>{
                    
                const productInfo=getProduct(productItem.productId);
               
                    const orderArivalTime=new Date(productItem.estimatedDeliveryTime);
                 const formattArivalDate = orderArivalTime.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
            orderSummaryHTML+=`
          <div class="order-details-grid">
            <div class="product-image-container">
              <img src="${productInfo.image}">
            </div>

            <div class="product-details">
              <div class="product-name">
                ${productInfo.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: ${formattArivalDate}
              </div>
              <div class="product-quantity">
                Quantity: ${productItem.quantity}
              </div>
              <button class="buy-again-button button-primary js-buy-again-button
              "data-product-id=${productItem.productId} data-order-id=${matchingOrder.id}>
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="tracking.html?orderId=${matchingOrder.id}&productId=${productItem.productId}">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
          </div>
        </div>
        `

        

            })
                }else{
                    return;
                }
                

           
    })
        document.querySelector('.js-order-grid').innerHTML=orderSummaryHTML;
        document.querySelectorAll('.js-buy-again-button').forEach((button)=>{
            button.addEventListener('click',()=>{
                const productId=button.dataset.productId;
                const orderId=button.dataset.orderId;
                orders.forEach((order)=>{
                    if(order.id===orderId){
                        order.products.forEach((productItem)=>{
                            if(productItem.productId===productId){
                                addToCart(productItem.productId);
                                addOrder(order);
                                renderYourOrder()
                            }

                        })
                    }
                   
                })

            })
        })
    
}
