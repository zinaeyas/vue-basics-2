<template>
  <div class="bg-black rounded-md text-white p-4 my-3" :class="className">
    <h1 class="text-3xl font-bold mb-4">{{ title }}</h1>
    <p class="text-lg" v-show="isActive">{{ content }}</p>
  <div class="flex space-x-2">
      <button class="bg-green-600 px-6 py-3 rounded-md text-white" @click="changeColor(bgColor)">change color</button>
        <button class="bg-green-600 px-6 py-3 rounded-md text-white" @click="$emit('show-alert',name)">Show alert</button>
        <button class="bg-green-600 px-6 py-3 rounded-md text-white" @click="changeTitle">change title</button>

  </div>
  </div>
</template>

<script >
export default {
    emits:['show-alert'],
  props: {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
    },
    className: {
      type: String,
    },
    isActive: {
      type: Boolean,
      required: true,
    },
    changeColor:{
        type : Function,
        required:true
    },
    changeTitle:{
        type: Function
    }
  },
  data(){
    return{
        bgColor:"bg-pink-600",
        name:"omer"
    }
  },
  methods:{
   
  }
};

</script>

<style>
</style>