<script>
import img1 from "../../../assets/how-works/map-marker.png"
import img2 from "../../../assets/how-works/menu.png"
import img3 from "../../../assets/how-works/invoice.png"
import img4 from "../../../assets/how-works/donut.png"

export default {
  data() {
    return {
      cards: [
        {
          image: img1,
          title: "Select location",
          description: "Choose the location where your food will be delivered.",
        },
        {
          image: img2,
          title: "Choose order",
          description: "Check over hundreds of menus to pick your favorite food.",
        },
        {
          image: img3,
          title: "Pay advanced",
          description: "It's quick, safe, and simple. Select several methods of payment.",
        },
        {
          image: img4,
          title: "Enjoy meals",
          description: "Food is made and delivered directly to your home.",
        }
      ]
    };
  },
};
</script>

<template>
    <div v-for="card in cards" class="
      flex
      flex-col
      flex-1
      justify-center
      my-[1.65rem]!
      md:my-[2rem]!
      lg:my-[2.25rem]!"
    >
      <img
        :src="card.image"
        class="h-32! md:h-35! lg:h-38! self-center"
      />

      <p class="
        font-sans-pro 
        text-[16px]/1! 
        md:text-[16.25px]/1! 
        lg:text-[17.5px]/1! 
        font-bold 
        text-[#434343]
        text-center
        tracking-[0.0275rem]
        pl-0.5!"
      >
        {{ card.title }}
      </p>

      <p class="
        font-open-sans 
        text-[12px]! 
        md:text-[13px]! 
        lg:text-[14px]! 
        text-[#9E9E9E]
        text-center
        tracking-[0.01rem]!
        py-4!"
      >
        {{ card.description }}
      </p>
    </div>
</template>