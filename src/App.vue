<template>
  <HelloWorld msg="Welcome to Your Vue.js App"/>
  <ChildComponent />
  <EventHandling />
</template>

<script>
import ChildComponent from './components/ChildComponent.vue';
import EventHandling from './components/EventHandling.vue';
import HelloWorld from './components/HelloWorld.vue'

export default {
  name: 'App',
  components: {
    HelloWorld,
    ChildComponent,
    EventHandling,
  }
}
</script>
