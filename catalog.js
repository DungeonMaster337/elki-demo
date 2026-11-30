const models = {
  classic: { name: 'Классическая', prices: { 150: 6900, 180: 8900, 210: 10900 } },
  blue: { name: 'Голубая', prices: { 150: 8400, 180: 10400, 210: 12900 } },
  snow: { name: 'Заснеженная', prices: { 150: 9900, 180: 11900, 210: 14900 } },
};

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

const dialog = document.querySelector('#order');
const title = dialog.querySelector('#order-title');
const size = dialog.querySelector('#height');
const total = dialog.querySelector('.total');
const summary = dialog.querySelector('.order-summary');
const preview = dialog.querySelector('#preview-order');

function updatePrice() {
  total.textContent = `Стоимость: ${rubles.format(Number(size.selectedOptions[0].dataset.price))}`;
  summary.textContent = '';
}

for (const button of document.querySelectorAll('.choose')) {
  button.addEventListener('click', () => {
    const model = models[button.dataset.model];
    title.textContent = model.name;
    size.replaceChildren();
    for (const [height, price] of Object.entries(model.prices)) {
      const option = new Option(`${height} см`, height);
      option.dataset.price = price;
      size.append(option);
    }

    updatePrice();
    dialog.showModal();
  });
}

size.addEventListener('change', updatePrice);
preview.addEventListener('click', () => {
  summary.textContent = `Пробный заказ: ёлка «${title.textContent}», ${size.value} см. ${total.textContent}.`;
});