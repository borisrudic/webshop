import { createRouter, createWebHistory } from "vue-router";
import Login from './views/Login.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [{
        path: '/login',
        component: Login,
    },
    {
        path: '/',
        component: () => import('./views/Landing.vue'),
    },
    {
        path: '/home',
        component: () => import('./views/Home.vue'),
    },
    {
        path: '/register',
        component: () => import('./views/Register.vue'),
    }
    ]
})

router.beforeEach((to, from, next) => {
    const publicPages = ['/login', '/register', '/']
    const authRequired = !publicPages.includes(to.path)
    const loggedIn = localStorage.getItem('user')

    // hide login page if user is logged in
    if (to.path === '/login' && loggedIn) {
        return next('/home')
    }

    if (authRequired && !loggedIn) {
        return next('/login')
    }

    next()
})

export default router
