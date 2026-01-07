<template>
<h1>Home Components</h1>
<h2>email: {{ email }}</h2>
<h1>Name: {{ getName() }}</h1>
<h2>All Data: {{ getData() }}</h2>
<input type="text" v-model="count"/>
<h2>{{ count }}</h2>
</template>

<script>
export default{
    name:'HomePage',
    data(){
        return{
            email:"sagar@test.com",
            count: 10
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