
let bagItemsObject;
onload();
function onload(){
  loadBagItemObjects();
    displayItemsInBag();
    displayBagSummary();
}
function displayBagSummary() {
  let bagSummaryContainer = document.querySelector('.bag-summary');
  let totalItem = bagItemObjects.length;
  let totalMRP = 0;
  let totalDiscount = 0;
  let convenienceFee = 99;
  bagItemObjects.forEach( bagItem => {
    totalMRP += bagItem.original_price;
    totalDiscount += ( bagItem.original_price - bagItem.current_price );
  });
  bagSummaryContainer.innerHTML = `<div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${totalItem} Items) </div>
            <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">Rs${totalMRP}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount">-Rs${totalDiscount}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">Rs ${convenienceFee}</span>
            </div>
            <hr>
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              <span class="price-item-value">Rs ${totalMRP - totalDiscount + convenienceFee}</span>
            </div>
          </div>
          <button class="btn-place-order">
            <div class="css-xjhrni">PLACE ORDER</div>
          </button>
        </div> `
}
function loadBagItemObjects() {
 console.log(bagItems);
  bagItemObjects = bagItems.map( itemID => {
  for ( let i=0; i<items.length; i++) {
    if ( itemID == items[i].id ) {
      return items[i];
    }
}
 });
 console.log(bagItemObjects);
}

function displayItemsInBag() {
    let containerItem = document.querySelector('.bag-items-container');
    let innerHTML = '';
    bagItemObjects.forEach( bagItem => {
      innerHTML += generateItemHTML(bagItem);
    } );
    containerItem.innerHTML = innerHTML;
 }
 function removeFromBag(itemID) {
    bagItems = bagItems.filter( bagItemID => bagItemID != itemID );
    localStorage.setItem('bagItems', JSON.stringify(bagItems));
    loadBagItemObjects();
    goToBag();
    displayItemsInBag();
    displayBagSummary();
 }
    
 function generateItemHTML (item) {
 return `<div class= "bag-item-container">
          <div class="item-left-part">
              <img class="bag-item-img" src="../${item.image}" alt="Item Image">
            </div>
            <div class="item-right-part">
              <div class="company">${item.company}</div>
              <div class="item-name">${item.item_name}</div>
              <div class="price-container">
                <span class="current-price">Rs ${item.current_price}</span>
                <span class="original-price">Rs ${item.original_price}</span>
                <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">14 days</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">10 Oct 2023</span>
              </div>
            </div>

            <div class="remove-from-cart" onclick="removeFromBag(${item.id})">X</div>
          </div>`;
}
