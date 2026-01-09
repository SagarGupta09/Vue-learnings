<template>
  <div class="hello-world">
    <h2>{{ msg }}</h2>

    <header>
      <slot name="header"></slot>
    </header>

    <main>
      <slot></slot>
      <slot name="content"></slot>
    </main>

    <footer>
      <slot name="footer"></slot>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  props: {
    msg: String
  }
}
</script>


