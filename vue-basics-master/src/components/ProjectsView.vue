<template>
        <div class="flex flex-col w-1/2 p-2 bg-gray-900 rounded-md border border-gray-600">
        <div
          class="h-full  flex justify-between  space-x-2 my-1 border border-gray-600  "
          v-for="(projects, index) in projects"
          :key="index"
        >
          <div class="w-2/10  border border-gray-600 flex justify-center items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="{1.5}"
              stroke="white"
              class="size-36"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z"
              />
            </svg>
          </div>
          <div class="w-8/10 my-3">
            <h1 class="text-gray-500">{{projects.title}}</h1>
            <h2 class="text-gray-100 text-md p-2"> {{ projects.description }}</h2>
            <h3 class="text-gray-100 text-md p-2"> {{ projects.priority }}</h3>

          </div>
        </div>
        </div>
    <!-- props:['projects'] -->

      </template>
<script>
  export default {
    props:{
      projects:{
        type: Array,
        required:true
      }
    },
    methods:{
      
    }
  }
  </script>
  
  <style>
  
  </style>
