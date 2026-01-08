<template>
  <div v-if="user">
    <h1>{{ name }}</h1>
    <h1>{{ user.email }}</h1>
    <button @click="getData">Call Function</button>
     <button @click="sendMessage">  Click Me </button>
  </div>
</template>

<script>
export default {
  name: 'ChildComponent',
  props: {
    name: String,
    user: {
      type: Object,
      required: true
    },
    getData: Function
  },
  methods:{
    sendMessage(){
        this.$emit('child-clicked', 'Hello Parent!')
    }
  }
}
</script>
