
let students = [];
async function loadStudents() {

    try {
        const response = await axios.get("http://localhost:3000/students");
students = response.data;

        

        // students = await response.json();

        displayStudents();

    } 
    catch (error) {
        console.log("Error:", error);
        alert("Unable to fetch student records!");
    }
}

async function addStudent() {

    let id = Number(document.getElementById("id").value);
    let name = document.getElementById("name").value.trim();
    let age = Number(document.getElementById("age").value);
    let course = document.getElementById("course").value.trim();

    if (!id || !name || !age || !course) {
        alert("Please fill all fields!");
        return;
    }

    if (students.some(s => s.id === id)) {
        alert("Student ID already exists!");
        return;
    }

    let student = {
        id: id,
        name: name,
        age: age,
        course: course
    };

    try {
        const response = await axios.post(
    "http://localhost:3000/new",
    student
);

        

        alert("Student added successfully!");

        // Fetch updated records from backend
        await loadStudents();

        document.getElementById("id").value = "";
        document.getElementById("name").value = "";
        document.getElementById("age").value = "";
        document.getElementById("course").value = "";

    } catch (error) {
        console.log(error);
        alert(error.message);
    }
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
    <button onclick="editStudent(${student.id})">
        Edit
    </button>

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


async function editStudent(id) {

    // Find the student using ID
    let student = students.find(s => s.id === id);

    if (!student) {
        alert("Student not found!");
        return;
    }

    // Take updated details from user
    let name = prompt("Enter updated name:", student.name);

    if (name === null) return;

    let age = prompt("Enter updated age:", student.age);

    if (age === null) return;

    let course = prompt("Enter updated course:", student.course);

    if (course === null) return;

    name = name.trim();
    age = Number(age);
    course = course.trim();

    if (!name || !Number.isInteger(age) || age <= 0 || !course) {
        alert("Please enter valid details!");
        return;
    }

    // Send PATCH request to backend
    try {

        const response = await axios.patch(
    `http://localhost:3000/students/${id}`,
    {
        name: name,
        age: age,
        course: course
    }
);

        alert("Student updated successfully!");

        // Fetch updated records
        await loadStudents();

    } catch (error) {
        console.log(error);
        alert(error.message);
    }
}


async function deleteStudent(id) {

    try {
        const response = await axios.delete(
    `http://localhost:3000/student/${id}`
);

        

        alert("Student deleted successfully!");

        // Fetch updated records from backend
        await loadStudents();

    } catch (error) {
        console.log(error);
        alert(error.message);
    }
}

loadStudents();