const form = document.getElementById('userForm');
const tableBody = document.querySelector('#userTable tbody');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const surname = document.getElementById('surname').value.trim();
  const age = document.getElementById('age').value.trim();

  if (!name || !surname || !age) {
    alert("Zehmet olmasa butun xanalari doldurun!");
    return;
  }

  const newRow = document.createElement('tr');
  newRow.innerHTML = `
    <td>${name}</td>
    <td>${surname}</td>
    <td>${age}</td>
    <td><button class="delete-btn">Delete</button></td>
  `;

  tableBody.appendChild(newRow);
  form.reset();

  const deleteBtn = newRow.querySelector('.delete-btn');
  deleteBtn.addEventListener('click', function() {
    newRow.remove();
  });
});

