import { createWebHistory,createRouter } from "vue-router"
import HelloWorld from "./components/HelloWorld.vue";
import AboutPage from "./components/AboutPage.vue";
import DashBoard from "./components/DashBoard.vue";
import ProfilePage from "./components/ProfilePage.vue";
import SettingPage from "./components/SettingPage.vue";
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
    },
    {
        name:'DashBoard',
        path:'/dashboard',
        component:DashBoard,
        children: [
      {
        path: 'profile',
        component: ProfilePage
      },
      {
        path: 'settings',
        component: SettingPage
      }
    ]
    }
];
const router =createRouter({
    history:createWebHistory(),
    routes
});
export default router;