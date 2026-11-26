import { addToCard } from "./addToCard";
import { homeQuantityToggle } from "./homeQuantityToggle";

 const productContainer = document.querySelector("#productContainer");
 const productTemplate = document.querySelector("#productTemplate");


export const showProducts = (products) => {

    if(!products){

        return false;
    }

    products.forEach((currEle) =>{
         const {id, name, category, price, stock, description, image} = currEle;

         const productClone = document.importNode(productTemplate.content, true);
         productClone.querySelector("#cardValue").setAttribute('id', `card${id}`);

         productClone.querySelector(".category").textContent = category;
         productClone.querySelector(".productName").textContent = name;
         productClone.querySelector(".productImage").src = image;
         productClone.querySelector(".productImage").alt = name;
         productClone.querySelector(".productDescription").textContent = description;
         productClone.querySelector(".productPrice").textContent = `PKR${price}`;
         productClone.querySelector(".productActualPrice").textContent = `PKR${price * 2}`;
         productClone.querySelector(".productStock").textContent = stock;

         // Function for quantity increment and decrement  
         productClone.querySelector(".stockElement").addEventListener('click', (event) => { homeQuantityToggle(event, id, stock);
            
         });

         // Function for addToCart 
         productClone.querySelector(".add-to-cart-button").addEventListener('click', (event) => { addToCard(event, id, stock);
            
         });



         productContainer.append(productClone);
    });
};