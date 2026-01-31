let employees = JSON.parse(localStorage.getItem("employees")) || [];

const list = document.getElementById("employeeList");
const search = document.getElementById("search");

function render(data) {
  list.innerHTML = "";
  data.forEach((emp, index) => {
    list.innerHTML += `
      <li>
        <span>${emp.name} – ${emp.role}</span>
        <span class="delete" onclick="removeEmployee(${index})">✖</span>
      </li>
    `;
  });
}

function addEmployee() {
  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;

  if (!name || !role) return alert("Fill all fields");

  employees.push({ name, role });
  localStorage.setItem("employees", JSON.stringify(employees));

  render(employees);
  document.getElementById("name").value = "";
  document.getElementById("role").value = "";
}

function removeEmployee(index) {
  employees.splice(index, 1);
  localStorage.setItem("employees", JSON.stringify(employees));
  render(employees);
}

search.addEventListener("input", () => {
  const value = search.value.toLowerCase();
  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(value) ||
    e.role.toLowerCase().includes(value)
  );
  render(filtered);
});

render(employees);
