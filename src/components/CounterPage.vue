<template>
  <h2>Count: {{ $store.state.count }}</h2>
  <h3>Double: {{ $store.getters.doubleCount }}</h3>

  <button @click="increment">Increment</button>
  <button @click="incrementAsync">Increment After 1s</button>
</template>

<script>
export default {
  methods: {
    increment() {
      this.$store.commit('increment')
    },
    incrementAsync() {
      this.$store.dispatch('incrementAsync')
    }
  }
}
</script>
