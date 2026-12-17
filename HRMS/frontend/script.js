
let students = [];

function addStudent() {

    let id = Number(document.getElementById("id").value);
    let name = document.getElementById("name").value.trim();
    let age = Number(document.getElementById("age").value);
    let course = document.getElementById("course").value.trim();

    if (!id || !name || !age || !course) {
        alert("Please fill all fields!");
        return;
    }

    let student = {
        id: id,
        name: name,
        age: age,
        course: course
    };

    if (students.some(s => s.id === id)) {
        alert("Student ID already exists!");
        return;
    }

    students.push(student);

    displayStudents();

    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}

function displayStudents() {

    let list = document.getElementById("studentList");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    let filteredStudents = students.filter(s =>
        s.name.toLowerCase().includes(search) ||
        s.course.toLowerCase().includes(search) ||
        String(s.id).includes(search)
    );

    filteredStudents.forEach(student => {

        let row = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.course}</td>
                <td>
                    <button class="delete-btn"
                    onclick="deleteStudent(${student.id})">
                    Delete
                    </button>
                </td>
            </tr>
        `;

        list.innerHTML += row;
    });
}

function deleteStudent(id) {

    students = students.filter(s => s.id !== id);

    displayStudents();
}
