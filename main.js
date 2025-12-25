const items = document.querySelector('.items');
const input = document.querySelector('.footer__input');
const form = document.querySelector('form');

function onAdd() {
  const text = input.value;
  if (text === '') {
    input.focus();
    return;
  }
  const item = createItem(text);
  items.appendChild(item);
  item.scrollIntoView({ block: 'center' });
  input.value = '';
  input.focus();
}

function createItem(text) {
  const item = document.createElement('li');
  item.setAttribute('class', 'item');

  const name = document.createElement('span');
  name.setAttribute('class', 'item__name');
  name.innerText = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.setAttribute('class', 'item__delete');
  deleteBtn.innerHTML = '<i class="xi-trash"></i>';
  deleteBtn.addEventListener('click', (e) => {
    items.removeChild(item);
  });

  item.appendChild(name);
  item.appendChild(deleteBtn);

  return item;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  onAdd();
});
