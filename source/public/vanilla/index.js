const contents = [
  ['Fast & smooth UI', 'Reusable components', 'Large ecosystem'],
  ['Components', 'JSX', 'State'],
  ['Official docs', 'Community', 'Tutorials'],
];

const buttons = document.querySelectorAll('#tab-buttons button');
const tabContent = document.getElementById('tab-content');

function displayContent(items) {
  const list = document.createElement('ul');
  list.innerHTML = items.map((item) => `<li>${item}</li>`).join('');
  tabContent.innerHTML = '';
  tabContent.appendChild(list);
}

function handleClick(event) {
  buttons.forEach((btn) => btn.classList.remove('active'));
  event.target.classList.add('active');
  const index = [...buttons].indexOf(event.target);
  displayContent(contents[index]);
}

buttons.forEach((btn) => btn.addEventListener('click', handleClick));
displayContent(contents[0]);
