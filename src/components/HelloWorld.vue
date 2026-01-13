<template>
  <div class="hello">
   <h1>User details</h1>
  <ul class="item" v-for="item in list" :key="item.id">
    <li>{{ item.id }}</li>
    <li>{{ item.username }}</li>
    <li>{{ item.email }}</li>
  </ul>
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
<style>
  .item{
    display: flex;
  }
  .item li{
        display: inline-block;
    width: 205px;
    border: 1px solid;
    text-align: center;
    padding: 10px;
  }
</style>