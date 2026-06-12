<template>
  <div class="">
    <heading-view title="Categories-show" :isActive="false" :content="content" :className="className" />

    <button
      class="bg-blue-600 px-6 py-2 rounded-md text-white"
      @click="$router.back()"
    >
      Go Back
    </button>
  </div>
</template>

<script >
import HeadingView from "@/components/CatePartilas/HeadingView.vue";
export default {
  components: { HeadingView },
  name: "ShowCategory",

  data() {
    return {
      title:"Show single category",
      content:"THis the show page for single category",
            className:"bg-blue-400 rounded-xl"

    };
  },
  mounted() {},
  methods: {
    goForward() {
      this.$router.forward();
    },
    redirectBack() {
      this.$router.push({ name: "category.index" });
      // this.$router.go(-1)
      // this.$router.back()
    },
  },
  created() {
    this.categoryID = this.$route.params.id;
    console.log(this.$route.query);
    console.log(this.$route);
  },
};
</script>

<style>
</style>