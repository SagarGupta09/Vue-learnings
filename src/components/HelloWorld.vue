<template>
  <div class="app">
    <h1>Student Management</h1>

    <!-- Add Student Form -->
    <form @submit.prevent="addStudent" class="form">
      <h2>Add New Student</h2>

      <div>
        <label>Name:</label>
        <input type="text" v-model="newStudent.name" />
        <span class="error" v-if="errors.name">{{ errors.name[0] }}</span>
      </div>

      <div>
        <label>Email:</label>
        <input type="email" v-model="newStudent.email" />
        <span class="error" v-if="errors.email">{{ errors.email[0] }}</span>
      </div>

      <div>
        <label>Password:</label>
        <input type="password" v-model="newStudent.password" />
        <span class="error" v-if="errors.password">{{ errors.password[0] }}</span>
      </div>

      <button type="submit">Add Student</button>
    </form>

    <hr />

    <!-- Display Students -->
    <h2>Student List</h2>
    <ul>
      <li v-for="student in students" :key="student.id">
        {{ student.name }} - {{ student.email }}
      </li>
    </ul>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "StudentApp",

  data() {
    return {
      students: [],
      newStudent: {
        name: "",
        email: "",
        password: ""
      },
      errors: {}
    };
  },

  mounted() {
    this.fetchStudents();
  },

  methods: {
    // Fetch all students
    fetchStudents() {
      axios
        .get("http://127.0.0.1:8000/api/student")
        .then(response => {
          this.students = response.data;
        })
        .catch(error => {
          console.error("API Error:", error);
        });
    },

    // Add a new student
    addStudent() {
      axios
        .post("http://127.0.0.1:8000/api/student", this.newStudent)
        .then(response => {
          alert(response.data.message);
          this.newStudent.name = "";
          this.newStudent.email = "";
          this.newStudent.password = "";
          this.errors = {};
          this.fetchStudents(); // refresh list
        })
        .catch(error => {
          if (error.response && error.response.status === 422) {
            // Validation errors
            this.errors = error.response.data.errors;
          } else {
            console.error("API Error:", error);
          }
        });
    }
  }
};
</script>

<style scoped>
.app {
  max-width: 600px;
  margin: 0 auto;
  font-family: Arial, sans-serif;
}

form {
  margin-bottom: 20px;
  padding: 10px;
  border: 1px solid #ccc;
}

form div {
  margin-bottom: 10px;
}

.error {
  color: red;
  font-size: 0.9rem;
  margin-left: 10px;
}

button {
  padding: 5px 10px;
  cursor: pointer;
}
</style>
