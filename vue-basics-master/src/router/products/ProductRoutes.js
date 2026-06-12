

const productRoutes = [
    {
        path:'/products/all',
        name:'product.all',
        component : ()=> import('@/views/products/ProductsView.vue')
    },
     {
        path:'/products/:id',
        name:'product.show',
        component : ()=> import('@/views/products/ShowProduct.vue')
    }
]

export default productRoutes;