<template>
  <div class="hello">
    <h1>{{ msg }}</h1>

    <ChildComponent>
      <!-- Default Slot Content -->
      <h1>Hello my name is Sagar</h1>
      <img
        src="https://images.stockcake.com/public/2/3/7/23754627-0a14-4855-971d-49de7b8aecfc_large/intense-anime-portrait-stockcake.jpg"
        width="200"
      />

      <!-- Named Slot -->
      <template v-slot:header>
        <h1>Header Content</h1>
      </template>
        <template v-slot:content>
        <p>Hello from name slot</p>
      </template>
      <template v-slot:footer>
        <button>click</button>
      </template>
    </ChildComponent>

  </div>
</template>

<script>
import ChildComponent from './ChildComponent.vue';

export default {
  name: 'HelloWorld',
  props: {
    msg: String
  },
  components: {
    ChildComponent
  }
}
</script>
