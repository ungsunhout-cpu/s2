let staffList = [
  { id: "1", name: "Zack", position: "Millionaire", salary: "900M", gender: "Male" },
  { id: "2", name: "Heang", position: "Dek teas", salary: "0", gender: "Male" }
];

let editIndex = -1;

function showTable() {
  let tableBody = document.getElementById("staffTable");
  let rows = "";

  for (let i = 0; i < staffList.length; i++) {
    rows += "<tr>";
    rows += "<td>" + staffList[i].id + "</td>";
    rows += "<td>" + staffList[i].name + "</td>";
    rows += "<td>" + staffList[i].position + "</td>";
    rows += "<td>$" + staffList[i].salary + "</td>";
    rows += "<td>" + staffList[i].gender + "</td>";
    rows += "<td>";
    rows += "<button class='btn-icon' onclick='editStaff(" + i + ")'><i class='fa-solid fa-pen-to-square'></i></button> ";
    rows += "<button class='btn-icon' onclick='deleteStaff(" + i + ")'><i class='fa-solid fa-trash'></i></button>";
    rows += "</td>";
    rows += "</tr>";
  }

  tableBody.innerHTML = rows;
}

function saveStaff() {
  let id = document.getElementById("txtId").value;
  let name = document.getElementById("txtName").value;
  let position = document.getElementById("txtPosition").value;
  let salary = document.getElementById("txtSalary").value;
  let gender = document.getElementById("cboGender").value;

  if (id == "" || name == "" || position == "" || salary == "" || gender == "") {
    alert("Please fill in all fields!");
    return;
  }

  let staff = {
    id: id,
    name: name,
    position: position,
    salary: salary,
    gender: gender
  };

  if (editIndex == -1) {
    staffList.push(staff);
  } else {
    staffList[editIndex] = staff;
    editIndex = -1;
    document.getElementById("btnSave").innerText = "Add Staff";
  }

  clearInput();
  showTable();
}

function editStaff(index) {
  document.getElementById("txtId").value = staffList[index].id;
  document.getElementById("txtName").value = staffList[index].name;
  document.getElementById("txtPosition").value = staffList[index].position;
  document.getElementById("txtSalary").value = staffList[index].salary;
  document.getElementById("cboGender").value = staffList[index].gender;

  editIndex = index;
  document.getElementById("btnSave").innerText = "Update Staff";
}

function deleteStaff(index) {
  let check = confirm("Are you sure you want to delete this staff?");

  if (check == true) {
    staffList.splice(index, 1);
    clearInput();
    editIndex = -1;
    document.getElementById("btnSave").innerText = "Add Staff";
    showTable();
  }
}

function clearInput() {
  document.getElementById("txtId").value = "";
  document.getElementById("txtName").value = "";
  document.getElementById("txtPosition").value = "";
  document.getElementById("txtSalary").value = "";
  document.getElementById("cboGender").value = "";
}

showTable();