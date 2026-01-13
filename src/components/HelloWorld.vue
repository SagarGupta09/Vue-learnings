<template>
  <div class="hello">
   <h1>User details</h1>
   <p v-for="item in list" :key="item">
 {{ item.id }}--- UserName:  {{ item.username }} <br /> Email:  {{ item.email }}
   </p>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'HelloWorld',
  data(){
    return{
      list:[]
    }
  },
  async mounted(){
    let result =await axios.get("https://jsonplaceholder.typicode.com/users");
    console.warn("api data",result.data)
    this.list=result.data;
  }
}
</script>
