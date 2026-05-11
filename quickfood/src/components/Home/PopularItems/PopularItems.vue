<script>
import { FaCircleArrowLeft, FaCircleArrowRight } from '@kalimahapps/vue-icons';
import img1 from "../../../assets/popular-items/popular-1.png"
import img2 from "../../../assets/popular-items/popular-2.png"
import img3 from "../../../assets/popular-items/popular-3.png"
import img4 from "../../../assets/popular-items/popular-4.png"
import img5 from "../../../assets/popular-items/popular-5.png"

export default {
  components: { 
    FaCircleArrowLeft,
    FaCircleArrowRight
  },
  data() {
    return {
      items: [
        {
          image: img1,
          name: "Cheese Burger",
          location: "Burger Arena",
          price: "3.88",
        },
        {
          image: img2,
          name: "Toffee's Cake",
          location: "Top Sticks",
          price: "4.00",
        },
        {
          image: img3,
          name: "Dancake",
          location: "Cake World",
          price: "1.99",
        },
        {
          image: img4,
          name: "Crispy Sandwich",
          location: "Fastfood Dine",
          price: "3.00",
        },
        {
          image: img5,
          name: "Thai Soup",
          location: "Foody Man",
          price: "2.79",
        },


        {
          image: img1,
          name: "Cheese Burger",
          location: "Burger Arena",
          price: "3.88",
        },
        {
          image: img2,
          name: "Toffee's Cake",
          location: "Top Sticks",
          price: "4.00",
        },
        {
          image: img3,
          name: "Dancake",
          location: "Cake World",
          price: "1.99",
        },
        {
          image: img4,
          name: "Crispy Sandwich",
          location: "Fastfood Dine",
          price: "3.00",
        },
        {
          image: img5,
          name: "Thai Soup",
          location: "Foody Man",
          price: "2.79",
        }
      ]
    };
  },
};
</script>

<template>
    <v-sheet
      class="mx-auto! flex-1 max-w-full!"
    >
      <v-slide-group
        v-model="model"
        class="py-8 md:py-11 lg:py-14"
        show-arrows
      >
        <template v-slot:prev>
          <FaCircleArrowLeft class="
            text-[45px]! 
            text-[#FAAA01] 
            drop-shadow-[0px_4px_6px_rgba(250,170,1,0.30)]" 
          />
        </template>

        <template v-slot:next>
          <FaCircleArrowRight class="text-[45px]! 
            text-[#FAAA01] 
            drop-shadow-[0px_4px_6px_rgba(250,170,1,0.30)]" 
          />
        </template>

        <v-slide-group-item
          v-for="item in items"
          :key="item"
        >
          <div class="m-[0.5rem]! md:m-[1rem]! lg:m-0.5! xl:m-2! flex flex-col">
            <img
              :src="item.image"
              class="mb-auto! w-full! h-[180px]! rounded-xl!"
            />

            <p class="
              font-sans-pro 
              text-[17.5px]!
              font-bold 
              text-[#424242]
              tracking-[0.0275rem]
              pt-3"
            >
              {{ item.name }}
            </p>

            <p class="
              font-sans-pro 
              text-[17.5px]! 
              text-[#FFB30E]
              tracking-[0.0275rem]"
            >
              <v-icon icon="mdi-map-marker" class="
                text-[17px]!
                text-[#FFB30E]
                my-auto!
                mb-0.5!" 
              />
              {{ item.location }}
            </p>

            <p class="
              font-sans-pro 
              text-[17.5px]! 
              font-bold 
              text-[#212121]
              tracking-[0.0275rem]"
            >
              ${{ item.price }}
            </p>

            <v-btn class="
              bg-[#F17228]!
              flex!
              my-3
              px-9
              py-[1.45rem]!
              drop-shadow-[0px_4px_6px_rgba(241,114,40,0.30)]"
            >
              <span class="
                text-white!
                font-bold
                font-sans-pro
                capitalize
                text-[13px]!
                ml-[0.3rem]!"
              >
                Order Now
              </span>
            </v-btn>
          </div>
        </v-slide-group-item>
      </v-slide-group>
    </v-sheet>
  </template>