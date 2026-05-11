<script setup>
import { ref } from 'vue'
import Navbar from '../components/Home/Navbar.vue'
import Header from '../components/Home/Header.vue'
import Body from '../components/Home/Body.vue'
import Footer from '../components/Home/Footer.vue'

defineProps({
  msg: String,
})

const count = ref(0)
</script>

<template>
  <Navbar/>
  
  <Header/>

  <Body/>

  <Footer/>
</template>
