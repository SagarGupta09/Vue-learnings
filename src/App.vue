<template>
  <HelloWorld msg="Welcome to Your Vue.js App"/>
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
