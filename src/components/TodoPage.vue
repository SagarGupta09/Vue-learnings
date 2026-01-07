<template>
  <div>
    <input v-model.trim="newTask" placeholder="Enter task" />
    <button @click="addTask">Add</button>
     <ul>
      <li v-for="task in tasks" :key="task.id">
        {{task.name}}
      </li>
    </ul>

    <p v-if="tasks.length === 0">No tasks found</p>
  </div>
</template>

<script>
export default {
    name:'TodoPage',
  data() {
    return {
     newTask : '',
     tasks : []
    }
  },
  methods: {
       addTask() {
  if (this.newTask.trim() === '') {
    return
  }

  this.tasks.push({
    id: Date.now(),
    name: this.newTask
  })

  this.newTask = ''
}

  }
}
</script>
