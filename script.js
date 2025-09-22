// ข้อมูลจำลอง (Mock Data) 10 คน
let data = [
  { name: "สมชาย ใจดี", email: "somchai@example.com" },
  { name: "สมหญิง สายสมร", email: "somying@example.com" },
  { name: "วิชัย เก่งงาน", email: "wichai@example.com" },
  { name: "กิตติพงษ์ สุขใจ", email: "kittipong@example.com" },
  { name: "พรทิพย์ งามสง่า", email: "porntip@example.com" },
  { name: "อดิศักดิ์ รุ่งเรือง", email: "adisak@example.com" },
  { name: "ชลธิชา สวยสด", email: "cholticha@example.com" },
  { name: "ณัฐพล ใจกล้า", email: "natthaphon@example.com" },
  { name: "สายฝน เย็นฉ่ำ", email: "saifon@example.com" },
  { name: "ปวีณา น่ารัก", email: "paweena@example.com" }
];

let editIndex = -1;

const form = document.getElementById("dataForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const tableBody = document.getElementById("dataTable");

function renderTable() {
  tableBody.innerHTML = "";
  data.forEach((item, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td>
          <button class="btn btn-warning btn-sm me-1" onclick="editData(${index})">
            <i class="bi bi-pencil"></i> แก้ไข
          </button>
          <button class="btn btn-danger btn-sm" onclick="deleteData(${index})">
            <i class="bi bi-trash"></i> ลบ
          </button>
        </td>
      </tr>
    `;
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value;
  const email = emailInput.value;

  if (editIndex === -1) {
    data.push({ name, email });
  } else {
    data[editIndex] = { name, email };
    editIndex = -1;
  }

  form.reset();
  renderTable();
});

function editData(index) {
  nameInput.value = data[index].name;
  emailInput.value = data[index].email;
  editIndex = index;
}

function deleteData(index) {
  data.splice(index, 1);
  renderTable();
}

// แสดงผลครั้งแรก (ตอนโหลดเว็บ)
renderTable();