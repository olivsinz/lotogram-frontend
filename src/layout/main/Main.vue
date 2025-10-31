<template>
  <Loading></Loading>
  <Logout></Logout>
  <template v-if="connected">
    <Connect></Connect>
    <Header></Header>
    <div class="">
      <div class="container">
        <div class="grid grid-cols-3"></div>
      </div>
    </div>
    <Footer></Footer>
  </template>
</template>
<script>
import Header from "./Header";
import Footer from "@/layout/me/Footer";

export default {
  components: {
    Header,
    Footer,
  },
  data() {
    return {};
  },
};
</script>
