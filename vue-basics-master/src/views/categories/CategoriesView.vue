<template>
  <div class="">
    <heading-view :title="title" :isActive="true" :content="content" :className="className" :changeColor="changeColor"  @show-alert="showAlert" :changeTitle="changeTitle" />
    <button
      class="bg-blue-600 px-6 py-2 rounded-md text-white"
      @click="$router.forward()"
    >
      Go forward
    </button>
  </div>
</template>

<script >
import HeadingView from "@/components/CatePartilas/HeadingView.vue";
export default {
  components: {
    HeadingView,
  },
  data() {
    return {
      title:"Categories",
      content:"THis Just a dummy description for the categories",
      className:"bg-green-900 rounded-xl"
    };
  },
  methods: {
  changeColor(bgColor) {
    console.log("function has been called")
    this.className = bgColor;
  },
  showAlert(name){
    alert(`Helllo ${name}`)
  },
   changeTitle(){
        this.title="Test"
    }
},
  created() {
    console.log(this.$route);
  },
};
</script>

<style>
</style>