let bagItems;
onload();
function onload() {
    let bagItemsStr = localStorage.getItem('bagItems');
    if (bagItemsStr) {
        bagItems = JSON.parse(bagItemsStr);
    } else {
        bagItems = [];
    }
    displayItems();
    goToBag();
}
function addToBag(itemID) {
    bagItems.push(itemID);
    localStorage.setItem('bagItems', JSON.stringify(bagItems));
    goToBag();
}
function goToBag() {
    let bagItemsElement = document.querySelector('.bag_count');
    if (bagItems.length > 0) {
        bagItemsElement.style.visibility = 'visible';
    bagItemsElement.innerText = bagItems.length;
    } else {
        bagItemsElement.style.visibility = 'hidden';
    }
}
function displayItems() {
let itemsContainerElement = document.querySelector('.items-container');
if (!itemsContainerElement) {
    return;
}
let innerHTML = '';
items.forEach( item => {
    innerHTML += `<div class="item-container">
                <img class="item-image" src="${item.image}" alt="Item 1">
                <div class="rating">${item.rating.stars} ★|${item.rating.count}</div>
                <div class="company-name">${item.company}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="price">
                    <span class="current-price">₹${item.current_price}</span>
                    <span class="original-price">₹${item.original_price}</span>
                    <span class="discount">${item.discount}% off</span>
                </div>
                <button class="add-to-bag-button" onclick="addToBag(${item.id})">ADD TO BAG</button>
            </div>`
});

itemsContainerElement.innerHTML = innerHTML;
}