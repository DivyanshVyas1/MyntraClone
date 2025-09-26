document.addEventListener('DOMContentLoaded', () => {
  loadBag();

  // event delegation: handle clicks on any remove button
  const bagItems = document.querySelector('.bag-items-container');
  if (bagItems) {
    bagItems.addEventListener('click', (e) => {
      const btn = e.target.closest('.remove-from-cart');
      if (!btn) return;
      const id = btn.dataset.id; // always read as string
      const itemEl = btn.closest('.bag-item-container');
      removeFromBag(id, itemEl);
    });
  }
});

function loadBag() {
  const bagItemList = JSON.parse(localStorage.getItem('bag')) || [];
  const bagItems = document.querySelector('.bag-items-container');
  const bagSummary = document.querySelector('.bag-summary');
  if (!bagItems || !bagSummary) return; // safe-guard

  let html = "";
  let totalMRP = 0;
  let totalDiscount = 0;

  if (bagItemList.length === 0) {
    bagItems.innerHTML = `<div class="empty">Your bag is empty.</div>`;
    bagSummary.innerHTML = `<div class="bag-details-container">
      <div class="price-header">PRICE DETAILS (0 Items)</div>
      <div class="price-item"><span>Total MRP</span><span>₹0</span></div>
      <div class="price-item priceDetail-base-discount"><span>Discount on MRP</span><span>-₹0</span></div>
      <div class="price-item"><span>Convenience Fee</span><span>₹0</span></div>
      <div class="price-footer"><span>Total Amount</span><span>₹0</span></div>
    </div>`;
    return;
  }

  bagItemList.forEach(item => {
    totalMRP += Number(item.original_price) || 0;
    totalDiscount += (Number(item.original_price) - Number(item.current_price)) || 0;

    html += `
      <div class="bag-item-container">
        <div class="item-left-part">
          <img class="bag-item-img" src="${item.image}" alt="${(item.item_name||'item')}">
        </div>
        <div class="item-right-part">
          <div class="company">${item.company || ''}</div>
          <div class="item-name">${item.item_name || ''}</div>
          <div class="price-container">
            <span class="current-price">Rs ${item.current_price}</span>
            <span class="original-price">Rs ${item.original_price}</span>
            <span class="discount-percentage">(${item.discount_percentage || 0}% OFF)</span>
          </div>
          <div class="return-period">
            <span class="return-period-days">${item.return_period || 0} days</span> return available
          </div>
          <div class="delivery-details">
            Delivery by <span class="delivery-details-days">${item.delivery_date || ''}</span>
          </div>
        </div>
        <!-- no inline onclick; use data-id for delegation -->
        <div class="remove-from-cart" data-id="${item.id}">X</div>
      </div>`;
  });

  bagItems.innerHTML = html;

  bagSummary.innerHTML = `
    <div class="bag-details-container">
      <div class="price-header">PRICE DETAILS (${bagItemList.length} Items)</div>
      <div class="price-item"><span>Total MRP</span><span>₹${totalMRP}</span></div>
      <div class="price-item priceDetail-base-discount"><span>Discount on MRP</span><span>-₹${totalDiscount}</span></div>
      <div class="price-item"><span>Convenience Fee</span><span>₹99</span></div>
      <div class="price-footer"><span>Total Amount</span><span>₹${totalMRP - totalDiscount + 99}</span></div>
    </div>
    <button class="btn-place-order">PLACE ORDER</button>
  `;
}

// remove from localStorage, with optional DOM fade animation
function removeFromBag(id, itemElement = null) {
  // debug helper:
  // console.log('removeFromBag called with id:', id);

  const bagItemList = JSON.parse(localStorage.getItem('bag')) || [];
  const newList = bagItemList.filter(item => String(item.id) !== String(id));
  localStorage.setItem('bag', JSON.stringify(newList));

  // animate removal if element passed
  if (itemElement) {
    itemElement.style.transition = 'opacity 200ms ease, transform 200ms ease';
    itemElement.style.opacity = '0';
    itemElement.style.transform = 'translateX(20px)';
    setTimeout(() => loadBag(), 220);
  } else {
    loadBag();
  }
}
