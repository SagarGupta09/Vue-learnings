<template>
  <div>
    <header>
      <slot name="header"></slot>
    </header>
     <content>
      <slot name="content"></slot>
     </content>
     <footer>
      <slot name="footer"></slot>
     </footer>

    <main>
      <slot></slot>
    </main>
  </div>
</template>

<script>
export default {
  name: 'ChildComponent'
}
</script>
