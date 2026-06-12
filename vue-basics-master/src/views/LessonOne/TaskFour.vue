<template>
    <div class="grid grid-rows-5 h-screen">
       <div class=" grid grid-cols-3">
        <div class="bg-red-500 "></div>
        <div class="bg-green-500 "></div>
        <div class="bg-blue-500 "></div>
       </div>


       <div class="bg-yellow-500 flex justify-around items-center">
        <div class="bg-blue-500 rounded-full w-18 h-18"></div>
        <div class="bg-blue-500 rounded-full w-12 h-12"></div>
        <div class="bg-blue-500 rounded-full w-8 h-8"></div>
       </div>


       <div class="grid grid-cols-3">
        <div class="relative">
        <div class="bg-blue-500 rounded-full w-6 h-6 absolute right-2 top-2"></div>
        </div>
        <div class="bg-gray-500 relative">
          <div class="bg-blue-500 rounded-full w-6 h-6 absolute right-2 top-2"></div>
        </div>
        <div class="bg-orange-500 relative">
        <div class="bg-blue-500 rounded-full w-6 h-6 absolute right-2 top-2"></div>
        </div>
       </div>

       <div class="bg-gray-300 grid grid-cols-3 gap-5 p-5">
        <div class="relative bg-amber-300">
        <div class="bg-blue-500 rounded-full w-6 h-6 absolute right-2 top-2"></div>
        </div>
        <div class="bg-gray-500 relative">
        <div class="bg-blue-500 rounded-full w-6 h-6 absolute right-2 top-2"></div>
        </div>
        <div class="bg-orange-500 relative">
          <div class="bg-blue-500 rounded-full w-6 h-6 absolute right-2 top-2"></div>
        </div>
       </div>
       <div class="grid grid-cols-3">
          <div class="bg-black"></div>
          <div class="bg-gray-600"></div>
          <div class="bg-red-500"></div>
       </div>
    </div>
</template>