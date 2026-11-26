export const addToCard = (event, id, stock) => {
  const currProduct = document.querySelector(`#card${id}`);
  
  let quantity = currProduct.querySelector('.productQuantity').innerText;
  let price = currProduct.querySelector('.productPrice').innerText;
  
  
};