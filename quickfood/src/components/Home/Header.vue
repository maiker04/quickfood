<script>
import OrderCard from "./OrderCard/OrderCard.vue";
import image from "../../assets/header-img.png"

export default {
  components: { 
    OrderCard
  },
  data() {
    return {
      image: image,
    };
  },
};
</script>

<template>
  <div class="
    app-paddings
    bg-gradient-to-b!
    from-[#f9d035]
    to-[#ffb607]
    flex!
    flex-col
    lg:flex-row
    overflow-hidden"
  >
    <div class="flex flex-col mx-auto lg:mx-0">
      <div class="
        pt-[7.5rem]!
        sm:pt-[8rem]!
        md:pt-[8.5rem]!
        lg:pt-[9rem]!
        xl:pt-[9.55rem]!"
      >
        <h1 class="
          font-sans-pro 
          text-[44px]/[2.75rem]! 
          sm:text-[50px]/[4.4rem]! 
          md:text-[56px]/[4.7rem]! 
          lg:text-[62px]/[5.35rem]! 
          xl:text-[68px]/[5.65rem]! 
          font-bold 
          text-white 
          tracking-[0.175rem]"
        >
          Are you starving?
        </h1>

        <p class="
          font-sans-pro
          text-[13px]!
          md:text-[15px]! 
          xl:text-[17px]! 
          text-[#504F4F]
          tracking-[0.01rem]">
          Within a few clicks, find meals that are accessible near you
        </p>
      </div>

      <OrderCard />
    </div>

    <div class="relative w-full">
      <div class="
        sm:w-fit! 
        sm:h-fit! 
        md:w-[24.5rem]! 
        relative 
        bottom-[-5rem] 
        lg:bottom-[-12.5rem]
        mx-auto!
        lg:mr-0!
        lg:ml-auto!"
      >
        <img
          :src="image"
          class="
            relative 
            object-cover 
            brightness-125 
            drop-shadow-[-20px_10px_15px_rgba(0,0,0,0.45)]"
        />
        <div class="absolute inset-0 bg-[#C9C9C9] opacity-8 rounded-full"></div>
      </div>
    </div>
  </div>
</template>
