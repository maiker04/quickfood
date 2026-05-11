<script>
import img1 from "../../../assets/deals/img1.png"
import img2 from "../../../assets/deals/img2.png"
import img3 from "../../../assets/deals/img3.png"
import img4 from "../../../assets/deals/img4.png"

export default {
  data() {
    return {
      deals: [
        {
          image: img1,
          discount: 15,
          name: "Greys Vage",
          days_remaining: 6,
        },
        {
          image: img2,
          discount: 10,
          name: "Greys Vage",
          days_remaining: 6,
        },
        {
          image: img3,
          discount: 25,
          name: "Greys Vage",
          days_remaining: 7,
        },
        {
          image: img4,
          discount: 20,
          name: "Greys Vage",
          days_remaining: 8,
        }
      ]
    };
  },
};
</script>

<template>
  <div v-for="deal in deals" class="my-4! sm:my-8! lg:my-16!">
    <div class="w-full">
      <img
        :src="deal.image"
        class="rounded-[0.65rem]! lg:h-[200px]! lg:w-[256.5px]! xl:h-[235px]! xl:w-[285px]!"
      />
      <div class="
        relative
        flex
        justify-center
        bottom-[3.5rem]
        md:bottom-[3.8rem]
        lg:bottom-[4rem]
        rounded-bl-[0.65rem]!
        rounded-tr-[1.55rem]!
        mb-[-3rem]!
        max-w-18
        md:max-w-25
        lg:max-w-28
        bg-[#FFB30E]"
      >
        <p class="
          font-sans-pro 
          text-[37px]/[3.5rem]! 
          md:text-[46px]/[3.8rem]! 
          lg:text-[52px]/[4rem]! 
          mr-1 
          text-white 
          font-bold"
        >
          {{ deal.discount }}
        </p>

        <div class="
          flex
          flex-col
          justify-center
          mt-1
          lg:mt-2"
        >
          <p class="
            font-sans-pro 
            text-[17px]/[1.1rem]! 
            md:text-[22px]/[1.15rem]! 
            lg:text-[26px]/[1.2rem]! 
            text-white 
            font-bold"
          >
            %
          </p>
          <p class="
            font-sans-pro 
            text-[12px]/[1rem]! 
            md:text-[14px]/[1.1rem]! 
            lg:text-[16px]/[1.2rem]! 
            text-white"
          >
            Off
          </p>
        </div>
      </div>
    </div>

    <p class="
      font-sans-pro 
      text-[14.5px]! 
      md:text-[16px]! 
      lg:text-[17.5px]! 
      font-bold 
      text-[#424242]
      tracking-[0.0275rem]
      pl-0.5!
      py-2"
    >
      {{ deal.name }}
    </p>

    <p class="
      font-sans-pro 
      text-[14.5px]! 
      md:text-[16px]! 
      lg:text-[17.5px]! 
      font-bold 
      text-[#F17228]
      tracking-[0.0275rem]
      bg-[#F17228]/20
      rounded-md
      w-max
      ml-0.5!
      my-0.5!
      md:px-3
      px-1.5!
      lg:px-3!
      py-[0.15rem]!"
    >
      {{ deal.days_remaining }} Days Remaining
    </p>
  </div>
</template>
