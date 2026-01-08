<template>
  <div>
    <h2>Event Handling Example</h2>
    <button v-on:click="incrementCount">Clicked {{ count }} times</button>

    <form @submit.prevent="submitForm">
      <input type="text" v-model="name" placeholder="Enter your name">
      <button type="submit">Submit</button>
    </form>

    <h3>Full Name: {{ fullName }}</h3>
  </div>
</template>

<script>
export default {
  data() {
    return {
      count: 0,
      name: "",
      firstName: "Sagar",
      lastName: "Gupta"
    };
  },
  methods: {
    incrementCount() {
      this.count++;
    },
    submitForm() {
      alert(`Form submitted! Name: ${this.name}`);
    }
  },
  computed: {
    fullName() {
      return this.firstName + " " + this.lastName;
    }
  }
};
</script>
