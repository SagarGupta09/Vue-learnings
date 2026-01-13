<template>
  <div class="hello">
    <h1>User Details</h1>

    <!-- Add User Form -->
    <form @submit.prevent="addUser" class="form">
      <input
        type="text"
        v-model="newUser.username"
        placeholder="Enter username"
      />
      <input
        type="email"
        v-model="newUser.email"
        placeholder="Enter email"
      />
      <button type="submit">Add User</button>
    </form>

    <hr />

    <!-- Users List -->
    <ul class="item" v-for="item in list" :key="item.id">
      <li>{{ item.id }}</li>
      <li>{{ item.username }}</li>
      <li>{{ item.email }}</li>
    </ul>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "HelloWorld",
  data() {
    return {
      list: [],
      newUser: {
        username: "",
        email: ""
      }
    };
  },
  async mounted() {
    const result = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    this.list = result.data;
  },
  methods: {
    async addUser() {
      // basic validation
      if (!this.newUser.username || !this.newUser.email) {
        alert("All fields are required");
        return;
      }

      // POST request
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/users",
        this.newUser
      );

      // add user to UI list manually
      this.list.push({
        id: this.list.length + 1,
        username: response.data.username,
        email: response.data.email
      });
      alert("User added successfully!");

      // reset form
      this.newUser.username = "";
      this.newUser.email = "";
    }
  }
};
</script>

<style>
.item {
  display: flex;
  list-style: none;
  padding: 0;
}
.item li {
  width: 205px;
  border: 1px solid;
  text-align: center;
  padding: 10px;
}

.form {
  margin-bottom: 20px;
}
.form input {
  margin-right: 10px;
  padding: 5px;
}
.form button {
  padding: 6px 12px;
}
</style>
