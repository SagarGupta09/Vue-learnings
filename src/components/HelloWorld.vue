<template>
  <div class="hello">
    <h1>{{ msg }}</h1>
    <ChildComponent>
      <h1>Hello my name is Sagar</h1>
      <img src="https://images.stockcake.com/public/2/3/7/23754627-0a14-4855-971d-49de7b8aecfc_large/intense-anime-portrait-stockcake.jpg" />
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
  components:ChildComponent
}
</script>
