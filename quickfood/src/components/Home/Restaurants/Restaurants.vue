<script>
import { FaTag, FaClock, FaStar } from '@kalimahapps/vue-icons';
import imgFood1 from "../../../assets/restaurants-food/img1.png"
import imgFood2 from "../../../assets/restaurants-food/img2.png"
import imgFood3 from "../../../assets/restaurants-food/img3.png"
import imgFood4 from "../../../assets/restaurants-food/img4.png"
import imgFood5 from "../../../assets/restaurants-food/img5.png"
import imgFood6 from "../../../assets/restaurants-food/img6.png"
import imgFood7 from "../../../assets/restaurants-food/img7.png"
import imgFood8 from "../../../assets/restaurants-food/img8.png"
import imgLogo1 from "../../../assets/restaurants-logos/img1.png"
import imgLogo2 from "../../../assets/restaurants-logos/img2.png"
import imgLogo3 from "../../../assets/restaurants-logos/img3.png"
import imgLogo4 from "../../../assets/restaurants-logos/img4.png"
import imgLogo5 from "../../../assets/restaurants-logos/img5.png"
import imgLogo6 from "../../../assets/restaurants-logos/img6.png"
import imgLogo7 from "../../../assets/restaurants-logos/img7.png"
import imgLogo8 from "../../../assets/restaurants-logos/img8.png"

export default {
  components: { 
    FaTag,
    FaClock,
    FaStar
  },
  data() {
    return {
      items: [
        {
          image: imgFood1,
          logo: imgLogo1,
          name: "Friendly's",
          stars: 46,
          isOpen: false,
          discount: 20,
          fast: true,
        },
        {
          image: imgFood2,
          logo: imgLogo2,
          name: "Pizza Pino",
          stars: 40,
          isOpen: false,
          discount: 15,
          fast: true,
        },
        {
          image: imgFood3,
          logo: imgLogo3,
          name: "Dunkin Donuts",
          stars: 20,
          isOpen: true,
          discount: 10,
          fast: true,
        },
        {
          image: imgFood4,
          logo: imgLogo4,
          name: "Subway",
          stars: 50,
          isOpen: true,
          discount: 15,
          fast: true,
        },
        {
          image: imgFood5,
          logo: imgLogo5,
          name: "Ruby Tuesday",
          stars: 26,
          isOpen: true,
          discount: 10,
          fast: false,
        },
        {
          image: imgFood6,
          logo: imgLogo6,
          name: "KFC",
          stars: 53,
          isOpen: true,
          discount: 25,
          fast: false,
        },
        {
          image: imgFood7,
          logo: imgLogo7,
          name: "Red Square",
          stars: 45,
          isOpen: true,
          discount: 10,
          fast: true,
        },
        {
          image: imgFood8,
          logo: imgLogo8,
          name: "Taco Bell",
          stars: 35,
          isOpen: true,
          discount: 10,
          fast: true,
        },
      ]
    };
  },
};
</script>

<template>
  <div v-for="item in items" class="flex mx-auto">
    <div class="flex flex-col mb-9">
      <div class="overflow-hidden">
        <img
          :src="item.image"
          class="rounded-[0.65rem]! w-[250px] h-[225px]"
        />
        <div class="
          relative
          flex
          bottom-[13.5rem]
          left-[0.5rem]"
        >
          <div class="
            rounded-[0.35rem]!
            px-3
            py-1
            bg-[#F17228]"
          >
            <p class="
              font-sans-pro
              text-[16.5px]
              text-white
              font-bold
              flex
              tracking-[0.05rem]"
            >
              <FaTag class="m-auto! mr-[0.4rem]! text-[17.5px]! text-white" />
              {{ item.discount }}% off
            </p>
          </div>

          <div v-if="item.fast" class="
            rounded-[0.35rem]!
            ml-2
            px-3
            py-1
            bg-[#FFB30E]"
          >
            <p class="
              font-sans-pro
              text-[16.5px]
              text-white
              font-bold
              flex
              tracking-[0.05rem]"
            >
              <FaClock class="m-auto! mr-[0.4rem]! text-[15px]! text-white" />
              Fast
            </p>
          </div>
        </div>
      </div>
      
      <div class="flex mt-2 mb-6">
        <img
          :src="item.logo"
          class="rounded-[0.6rem]!"
        />

        <div class="flex flex-col ml-5">
          <p class="
            font-sans-pro 
            text-[17.5px]!
            font-bold 
            text-[#424242]
            tracking-[0.0275rem]
            text-left"
          >
            {{ item.name }}
          </p>

          <p class="
            font-sans-pro 
            text-[17.5px]!
            text-[#FFB30E]
            tracking-[0.0275rem]
            flex"
          >
            <FaStar class="my-auto mr-2 text-[19px]!" />
            {{ item.stars }}
          </p>
        </div>
      </div>

      <p :class="[
        'font-sans-pro ',
        'text-[17.5px]! ',
        'font-bold ',
        item.isOpen === true ? 'text-[#79B93C]' : 'text-[#F17228]',
        'tracking-[0.0275rem]',
        item.isOpen === true ? 'bg-[#79B93C]/20' : 'bg-[#F17228]/20',
        'rounded-lg',
        'w-max',
        'px-3',
        'py-[0.15rem]!']"
      >
        {{ item.isOpen === true ? "Open now" : "Opens tomorrow" }}
      </p>
    </div>
  </div>
</template>