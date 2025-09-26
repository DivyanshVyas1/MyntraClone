Items_container = document.querySelector('.itemsContainer');
Items_html = Items_container.innerHTML;

function addItems(items) {
    for (let i = 0; i < items.length; i++) {
        Items_html += `
            <div class="itemContainer">
                
                <img src=${items[i].image} class="ProductImage" alt="">
                <div class="rating">${items[i].rating.stars}⭐|${items[i].rating.count}</div>
                <div class="companyName">${items[i].company}</div>
                <div class="productName">${items[i].item_name}</div>
                <span class="price">${items[i].current_price}</span>
                <span class="originalPrice">${items[i].original_price}</span>
                <span class="discount">(${items[i].discount_percentage}% OFF)</span>
                <div>
                <button class="addToBag" onclick="addToBag(${i})">Add to Bag</button>
                </div>

            </div>`
    }
    Items_container.innerHTML = Items_html;
}

function addToBag(index) {
    let bagItemList = JSON.parse(localStorage.getItem('bag')) || [];
    bagItemList.push(items[index]);
    localStorage.setItem('bag', JSON.stringify(bagItemList));
    alert("Item added to bag!");
}

addItems(items);



