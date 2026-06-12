<template>
       <div class="flex flex-col w-1/2 p-2 bg-gray-900 rounded-md border border-gray-600">
        <div
          class="h-full p-2 w-full rounded-xl bg-gray-800 my-2"
          v-for="(prices, index) in prices"
           :key="index"
           >
          <div class="w-full">
            <h3 class="text-gray-500"> {{ prices.title }}</h3>
            <h4 class="text-gray-100 text-lg">
             {{prices.sub_title}}
            </h4>
          </div>
          <div class="flex justify-between p-2">
            <div class="">
              <div class="flex items-center justify-center space-x-10">
                <div class="flex flex-col my-1 text-white">
                  <h2>{{ prices.cost }}</h2>
                  <h2> {{prices.heading_one}}</h2>
                  <h3> {{prices.heading_two}}</h3>

                </div>
              </div>
            </div>
          </div>
          <div class="flex justify-between space-x-1.5 p-2">
            <div class="">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="white"
                class="size-12"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
            </div>
            <div class="text-white">
              <div>
                <p class="text-md">
                  Lifetime access
                  <span class="text-gray-600"
                    >— get instant access to everything we have today, plus any
                    new components and templates we add in the future.</span >
                </p>
              </div>
            </div>
          </div>
          </div>
          </div>
      </template>

    <script>
  export default {
    props:{
      prices:{
        type: Array,
        required:true
      }
    }
  }
  </script>
  
  <style>
  
  </style>
