// import DefaultLayout from '@/components/layouts/DefaultLayout.vue';


const categoryRoutes = {
    path: "/categories",
    // component:DefaultLayout,
   
    children: [
        {
            path: '',
            name: 'category.index',
            component: () => import('@/views/categories/CategoriesView.vue'),
           
        },
        {
            path: 'show/:id',
            name: 'category.show',
            component: () => import('@/views/categories/ShowCategory.vue'),
           
        }
    ]

}

export default categoryRoutes;