import { createRouter, createWebHistory } from 'vue-router'
// import routes from './routes'

// check user Auth for the incoming routes
const routes = [
  {
    path:'/',
    name:'task.one',
    component: import('@/views/LessonOne/TaskOne.vue')
  },
  {
    path:'/task-two',
    name:'task.two',
    component: import('@/views/LessonOne/LessonTwo.vue')
  },
  {
    path:'/task-three',
    name:'task.three',
    component: import('@/views/LessonOne/TaskThree.vue')
  },
   {
    path:'/task-three',
    name:'task.three',
    component: import('@/views/LessonOne/TaskThree.vue')
  },
   {
    path:'/task-four',
    name:'task.four',
    component: import('@/views/LessonOne/TaskFour.vue')
  }
]
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})


export default router
