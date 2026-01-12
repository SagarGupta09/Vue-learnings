import { createWebHistory,createRouter } from "vue-router"
import HelloWorld from "./components/HelloWorld.vue";
import AboutPage from "./components/AboutPage.vue";
const routes=[
    {
        name:'HelloWorld',
        path:'/',
        component:HelloWorld
    },
     {
        name:'AboutPage',
        path:'/about',
        component:AboutPage
    }
];
const router =createRouter({
    history:createWebHistory(),
    routes
});
export default router;