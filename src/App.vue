<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <HelloWorld msg="Slot in vue js"/>
  <ChildComponent />
</template>

<script>
import ChildComponent from './components/ChildComponent.vue';
import HelloWorld from './components/HelloWorld.vue'

export default {
  name: 'App',
  components: {
    HelloWorld,
    ChildComponent
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
