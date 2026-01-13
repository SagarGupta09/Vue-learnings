<template>
  <div class="hello">
   <h1>Simple Form</h1>
   <ul>
    <li v-for="item in errors" v-bind:key="item" style="color:red">
      {{ item }}
    </li>
   </ul>
   <form @submit.prevent="login">
   <label for="Email">Email: </label>
   <input type="text" placeholder="Enter your Email" v-model="form.email">
   <br /> <br />
   <label>City: </label>
   <select v-model="form.city">
      <option disabled value="">Select City</option>
    <option>Dhangadhi </option>
    <option>Pokhara</option>
    <option>Kathmandu</option>
   </select>
   <br /> <br />
   <h3>Technology</h3>
     <label>Laravel: </label>
   <input type="checkbox" value="Laravel" v-model="form.technology">
   <br /> <br />
   <label>Vue.js: </label>
   <input type="checkbox" value="Vue.js" v-model="form.technology">
   <br /> <br />
   <label>Gender: </label>
   <br />
     <label>Male</label>
   <input type="radio" value="male" v-model="form.gender">
   <br /> 
   <label>Female </label>
   <input type="radio" value="female" v-model="form.gender">
   <br /> <br />
    <label for="Password">Password: </label>
   <input type="password" placeholder="Enter your Passowrd" v-model="form.password">
   <br /> <br />
   <button type="submit">Login</button>
   </form>
  </div>
</template>

<script>
export default {
  name: "HelloWorld",
  data() {
    return {
      form: {
        email: "",
        city: "",
        technology: [],
        gender: "",
        password: ""
      },
      errors: []
    };
  },
  methods: {
    login() {
      this.errors = [];

      if (!this.form.email) this.errors.push("Email is required");
      if (!this.form.city) this.errors.push("City is required");
      if (this.form.technology.length === 0) this.errors.push("Select at least one technology");
      if (!this.form.gender) this.errors.push("Gender is required");
      if (!this.form.password) this.errors.push("Password is required");
      else if (this.form.password.length < 6) this.errors.push("Password must be at least 6 characters");


      if (this.errors.length === 0) {
        alert("Form Submitted Successfully");
        console.log(this.form);
        this.form = {
          email: "",
          city: "",
          technology: [],
          gender: "",
          password: ""
        };
      }
      
    }
  }
};
</script>

<style scoped>
.error {
  color: red;
  margin-bottom: 5px;
}
</style>