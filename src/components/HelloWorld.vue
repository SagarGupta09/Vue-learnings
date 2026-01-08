<template>
  <div class="hello">
    <h1>Pass data to child component</h1>
    <ChildComponent
  name="Sagar Gupta"
  :user="user"
  :getData="getData"
  @child-clicked="handleClick"
/>


  </div>
</template>

<script>
import ChildComponent from './ChildComponent.vue'

export default {
  name: 'HelloWorld',
  components: {
    ChildComponent
  },
  data() {
    return {
      user: {
        name: 'Sagar Gupta',
        email: 'sagar@test.com'
      }
    }
  },
  methods: {
    getData() {
      console.warn('Parent function called')
    },
     handleClick(message) {
      console.log(message)
    }
  }
}
</script>
