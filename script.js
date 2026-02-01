const pricingData = [
  { views: '10K', price: 8 },
  { views: '50K', price: 12 },
  { views: '100K', price: 16 },
  { views: '500K', price: 24 },
  { views: '1M', price: 36 }
];

const slider = document.getElementById('slider');
const pageviews = document.getElementById('pageviews');
const price = document.getElementById('price');
const billingToggle = document.getElementById('billing-toggle');

function updatePricing() {
  const index = parseInt(slider.value, 10) - 1;
  let current = pricingData[index];
  let yearly = billingToggle.checked;
  let finalPrice = yearly ? (current.price * 0.75) : current.price;
  pageviews.textContent = `${current.views} PAGEVIEWS`;
  price.innerHTML = `$${finalPrice.toFixed(2)} <span>/ month</span>`;
  updateSliderFill();
}

function updateSliderFill() {
  const percent = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
  slider.style.background = `linear-gradient(90deg, #a5f3eb ${percent}%, #eaeefb ${percent}%)`;
}

slider.addEventListener('input', updatePricing);
billingToggle.addEventListener('change', updatePricing);

updatePricing();