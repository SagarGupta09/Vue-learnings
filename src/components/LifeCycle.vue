<template>
  <div>
    <h2>{{ message }}</h2>
    <button @click="updateMessage">Update Message</button>
  </div>
</template>

<script>
export default {
    name :"LifeCycle",
  data() {
    return {
      message: "Hello Vue!"
    }
  },
  beforeCreate() {
    console.log("beforeCreate called");
  },
  created() {
    console.log("created called");
  },
  beforeMount() {
    console.log("beforeMount called",this.$el);
  },
  mounted() {
    console.log("mounted called",this.$el);
  },
  beforeUpdate() {
    console.log("beforeUpdate called");
  },
  updated() {
    console.log("updated called");
  },
  beforeUnmount() {
    console.log("beforeUnmount called");
  },
  unmounted() {
    console.log("unmounted called");
  },
  methods: {
    updateMessage() {
      this.message = "Updated Message!";
    }
  }
}
</script>
