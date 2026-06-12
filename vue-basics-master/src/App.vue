<template>
  <div class=" flex flex-col h-screen">
    <component :is="layout">

    </component>
  </div>
</template>

<script >
import DefaultLayout from './components/layouts/DefaultLayout.vue';
import AuthLayout from './components/layouts/AuthLayout.vue';
export default {

computed:{
    layout() {
    const layouts = {
      default: DefaultLayout,
      auth: AuthLayout,
      
    }
    const selected  = this.$route.meta.layout || "default"; 
    return layouts[selected]
}
}
}
</script>

<style>

</style>