<template>
  <div id="app">
    <h1>Vue Component Example</h1>

    <!-- Buttons to switch dynamic components -->
    <button @click="currentComponent = 'HomePage'">Home</button>
    <button @click="currentComponent = 'UserProfile'">Profile</button>

    <hr />

    <!-- Dynamic component rendering -->
    <component :is="currentComponent" />

    <hr />

    <!-- HelloWorld component with slots -->
    <HelloWorld msg="Slot Example in Vue.js">
      <!-- Default Slot -->
      <p>Default Slot Content: Hello my name is Sagar</p>

      <!-- Named Slots -->
      <template #header>
        <h3>Header Slot Content</h3>
      </template>

      <template #content>
        <p>Content Slot says Hello!</p>
      </template>

      <template #footer>
        <button>Click Me</button>
      </template>
    </HelloWorld>
  </div>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'
import HomePage from './components/HomePage.vue'
import UserProfile from './components/UserProfile.vue'

export default {
  name: 'App',
  components: {
    HelloWorld,
    HomePage,
    UserProfile
  },
  data() {
    return {
      currentComponent: 'HomePage' // Default dynamic component
    }
  }
}
</script>


