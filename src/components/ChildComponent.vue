<template>
  <div class="child-component">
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
  name: 'ChildComponent'
}
</script>

