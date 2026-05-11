<script>
import img1 from "../../../assets/features/icon1.png"
import img2 from "../../../assets/features/icon2.png"
import img3 from "../../../assets/features/icon3.png"

export default {
  data() {
    return {
      features: [
        {
          image: img1,
          description: "Daily Discounts",
        },
        {
          image: img2,
          description: "Live Tracing",
        },
        {
          image: img3,
          description: "Quick Delivery",
        },
      ]
    };
  },
};
</script>

<template>
    <div v-for="(feature, key) in features" :key='key' class="
      flex
      flex-1
      justify-start
      md:justify-center
      items-center"
    >
      <img
        :src="feature.image" class="
          h-21! 
          w-21! 
          md:h-23! 
          md:w-23! 
          lg:h-26! 
          lg:w-26! 
          self-center"
      />

      <span class="
        text-transparent 
        bg-clip-text 
        bg-gradient-to-br 
        from-[#FB3C00] 
        to-[#FFB800]"
      >
        <p class="
          font-sans-pro 
          text-[16px]! 
          md:text-[19.5px]! 
          lg:text-[22px]! 
          font-bold 
          text-left
          tracking-[0.0275rem]
          max-w-min
          pl-5!"
        >
          {{ feature.description }}
        </p>
      </span>

      <v-divider v-if="key != features.length - 1" :thickness="2" vertical class="
        mx-7!
        my-3!
        hidden!
        lg:flex!
      "></v-divider>
    </div>
</template>