<template>
<h1>Home Components</h1>
<h2>email: {{ email }}</h2>
<h1>Name: {{ getName() }}</h1>
<h2>All Data: {{ getData() }}</h2>
<input type="text" v-model="count"/>
<h2>{{ count }}</h2>

 <button v-on:click="show = !show">Toggle</button>
  <p v-if="show">This is visible</p>
  <p v-show="show">This is shown/hidden</p>

  <ul>
    <li v-for="item in technology" :key="item">
        {{ item }}
    </li>
  </ul>
   <ul>
    <li v-for="item in user" :key="item.email">
      User Name is:  {{ item.Name }} <br/> User Email is: {{ item.Email }}
    </li>
  </ul>

</template>

<script>
export default{
    name:'HomePage',
    data(){
        return{
            email:"sagar@test.com",
            count: 10,
            show: true,
            technology: ['Php','Java','C++','NodeJS','Laravel'],
            user:[
                {Name:'Sagar',Email:'Sagar@test.com'}
                ,
                {Name:'Diwakar',Email:'Diwakar@test.com',}
                ,
                {Name:'Shreya',Email:'Shreya@test.com'}
                ,
                {Name:'Subodh',Email:'Subodh@test.com'}
                ,
                
            ]
                    
        }
    },
    methods:{
        getName(){
            return "Sagar Gupta"
        },
        getData(){
            return{
                name : "Sagar",
                email :this.email
            }
        }
    }
}
</script>
<style scoped>
    h1{
        color: paleturquoise;
    }
</style>