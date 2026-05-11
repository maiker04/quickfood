<script>
import Deals from "./Deals/Deals.vue";
import HowWorks from "./HowWorks/HowWorks.vue";
import PopularItems from "./PopularItems/PopularItems.vue";
import Restaurants from "./Restaurants/Restaurants.vue";
import Features from "./Features/Features.vue";

import { FlFilledIOsArrowRtl } from '@kalimahapps/vue-icons';
import { FaBandsGooglePlay } from '@kalimahapps/vue-icons';
import { FaBandsApple } from '@kalimahapps/vue-icons';

import image from "../../assets/download-app.png"

import details1 from "../../assets/details/details1.png"
import details2 from "../../assets/details/details2.png"
import details3 from "../../assets/details/details3.png"

export default {
  components: {
    Deals,
    HowWorks,
    PopularItems,
    Restaurants,
    Features,

    FlFilledIOsArrowRtl,
    FaBandsGooglePlay,
    FaBandsApple,
  },
  data() {
    return {
      image: image,
      details1: details1,
      details2: details2,
      details3: details3,
    };
  },
};
</script>

<template>
  <div class="
    app-paddings
    bg-white
    grid
    grid-cols-2!
    lg:grid-cols-4!
    gap-3"
  >
    <Deals />
  </div>

  <div class="
    app-paddings
    flex
    flex-col
    justify-center
    bg-gradient-to-b!
    from-[#FFCE67]/22
    to-[#FDEDCA]/0"
  >
    <div class="flex flex-col justify-center my-7! md:my-10! lg:my-13!">
      <p class="
        font-sans-pro 
        text-[25px]! 
        md:text-[30px]! 
        lg:text-[35px]! 
        text-[#F17228] 
        font-bold 
        text-center
        tracking-[0.015rem]"
      >
        How does it work
      </p>
      
      <div class="
        grid!
        grid-cols-2!
        lg:grid-cols-4!
        gap-2!
        lg:gap-5!"
      >
        <HowWorks />
      </div>
    </div>
  </div>

  <div class="
    app-paddings
    flex
    flex-col
    justify-center"
  >
    <div class="flex flex-col justify-center my-0.5!">
      <p class="
        font-sans-pro 
        text-[25px]! 
        md:text-[30px]! 
        lg:text-[35px]! 
        text-[#212121] 
        font-bold 
        text-center
        tracking-[0.015rem]"
      >
        Popular items
      </p>

      <PopularItems />
    </div>
  </div>

  <div class="
    app-paddings
    flex
    flex-col
    justify-center"
  >
    <div class="flex flex-col justify-center my-0.5!">
      <p class="
        font-sans-pro 
        text-[25px]! 
        md:text-[30px]! 
        lg:text-[35px]! 
        text-[#212121] 
        font-bold 
        text-center
        tracking-[0.015rem]"
      >
        Featured Restaurants
      </p>

      <div class="
        grid!
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        gap-3
        pt-14
        pb-3"
      >
        <Restaurants />
      </div>

      <v-btn class="
        bg-gradient-to-r!
        from-[#FFBA26]
        to-[#FF9A0E]
        flex!
        max-w-fit!
        mx-auto
        mt-5!
        mb-14!
        px-9
        py-[1.45rem]!
        rounded-lg
        drop-shadow-[0px_4px_6px_rgba(255,154,14,0.30)]"
      >
        <span class="
          text-white!
          font-bold
          font-sans-pro
          capitalize
          text-[13px]!
          ml-[0.3rem]!
          flex"
        >
          View All
          <FlFilledIOsArrowRtl class="my-auto ml-1 text-[11px]!" />
        </span>
      </v-btn>
    </div>
  </div>

  <div class="
    app-paddings
    bg-[#FEEFD0]
    flex
    justify-center"
  >
    <div class="
      flex!
      flex-col
      md:flex-row
      bg-white
      rounded-xl
      gap-7!
      md:gap-3!
      p-10!
      mx-auto
      mt-24!
      mb-15!
      features-paddings"
    >
      <Features />
    </div>
  </div>

  <div class="
    bg-gradient-to-bl!
    from-[#FFAE00]
    to-[#FF8A00]
    flex
    justify-center
    pb-10
    overflow-hidden!"
  >
    <div className="
      relative 
      bottom-0 
      h-60!
      bg-[#FEEFD0]
      rounded-b-[100%]
      w-[120%]
      -ml-[10%]"
    >
      <div className="features-paddings flex flex-col-reverse md:flex-row self-center">
        <div class="relative w-full">
          <div class="
            w-[17rem]! 
            md:w-[24.5rem]! 
            relative 
            lg:bottom-[1rem]
            mx-auto!
            lg:ml-0!
            lg:mr-auto!"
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

        <div className="flex flex-col">
          <span class="
            text-transparent 
            bg-clip-text 
            bg-gradient-to-br 
            from-[#FFB800] 
            to-[#FF8A00]"
          >
            <p class="
              font-sans-pro 
              text-[32px]! 
              md:text-[40px]! 
              lg:text-[48px]! 
              font-bold 
              tracking-[0.0275rem]"
            >
              Install the app
            </p>
          </span>

          <p  class="
            font-open-sans 
            text-[12px]! 
            md:text-[13px]! 
            lg:text-[14px]! 
            text-[#9E9E9E]
            tracking-[0.01rem]!"
          >
            It's never been easier to order food. Look for the finest discounts 
            and you'll be lost in a world of delectable food.
          </p>

          <div className="flex flex-row gap-2 mt-2 md:my-4">
            <v-btn class="shadow-lg! shadow-[#ffae0064] bg-white! px-0!">
              <FaBandsGooglePlay class="
                my-auto! 
                mx-[0.4rem]! 
                text-[23px]! 
                text-[#F17228]"
              />
              <div className="flex flex-col mr-2 mt-0.5!">
                <span class="
                  font-open-sans 
                  text-[9px]/1! 
                  text-gray-500
                  normal-case! 
                  font-extrabold 
                  text-left
                  tracking-[0.03rem]"
                >
                  Get it on
                </span>

                <span class="
                  font-open-sans 
                  text-[17px]! 
                  text-gray-700
                  capitalize! 
                  font-extrabold 
                  text-left
                  tracking-[0.03rem]"
                >
                  Google Play
                </span>
              </div>
            </v-btn>

            <v-btn class="shadow-lg! shadow-[#ffae0064] bg-white! px-0!">
              <FaBandsGooglePlay class="
                my-auto! 
                mx-[0.4rem]! 
                text-[23px]! 
                text-[#F17228]"
              />
              <div className="flex flex-col mr-2 mt-0.5!">
                <span class="
                  font-open-sans 
                  text-[9px]/1! 
                  text-gray-500
                  normal-case! 
                  font-extrabold 
                  text-left
                  tracking-[0.03rem]"
                >
                  Download on
                </span>

                <span class="
                  font-open-sans 
                  text-[17px]! 
                  text-gray-700
                  capitalize! 
                  font-extrabold 
                  text-left
                  tracking-[0.03rem]"
                >
                  App Store
                </span>
              </div>
            </v-btn>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="
    app-paddings
    flex
    flex-col
    justify-center"
  >
    <div class="flex flex-col justify-center my-15!">
      <div class="
        flex 
        flex-col-reverse
        md:flex-row 
        flex-1 
        rounded-md
        shadow-[-4px_6px_15px_rgba(0,0,0,0.15)]
        my-6"
      >
        <div class="
          flex 
          flex-col
          flex-1
          p-4!
          md:p-6!
          lg:p-10!"
        >
          <p class="
            font-sans-pro 
            text-[25px]/7! 
            sm:text-[28px]/9! 
            lg:text-[34px]/10! 
            text-[#353535]
            normal-case! 
            font-black 
            tracking-[0.03rem]
            mt-6"
          >
            Best deals <span class="text-[#FFB30E]">Crispy Sandwiches</span>
          </p>

          <p class="
            font-open-sans 
            text-[12px]! 
            text-[#616161]/70
            normal-case! 
            font-semibold 
            tracking-[0.03rem]
            my-4"
          >
            Enjoy the large size of sandwiches. Complete 
            perfect slice of sandwiches.
          </p>

          <v-btn class="
            bg-gradient-to-br!
            from-[#FFBA26]
            to-[#FF9A0E]
            flex!
            mt-auto!
            px-9
            py-[1.45rem]!
            rounded-lg
            drop-shadow-[0px_4px_6px_rgba(255,154,14,0.30)]"
          >
            <span class="
              text-white!
              font-bold
              font-sans-pro
              uppercase
              text-[13px]!
              ml-[0.3rem]!
              flex"
            >
              Proceed to order
              <FlFilledIOsArrowRtl class="my-auto ml-1 text-[12px]!" />
            </span>
          </v-btn>
        </div>

        <img
          :src="details1"
          class="
            object-cover
            flex-2
            md:min-w-120
            md:max-w-150
            rounded-tr-md
            rounded-tl-md
            md:rounded-tl-none
            md:rounded-br-md"
        />
      </div>

      <div class="
        flex 
        flex-col-reverse
        md:flex-row-reverse 
        flex-1 
        rounded-md
        shadow-[-4px_6px_15px_rgba(0,0,0,0.15)]
        my-6"
      >
        <div class="
          flex 
          flex-col
          flex-1
          p-4!
          md:p-6!
          lg:p-10!"
        >
          <p class="
            font-sans-pro 
            text-[25px]/7! 
            sm:text-[28px]/9! 
            lg:text-[34px]/10! 
            text-[#353535]
            normal-case! 
            font-black 
            tracking-[0.03rem]
            mt-6"
          >
            Celebrate parties with <span class="text-[#FFB30E]">Fried Chicken</span>
          </p>

          <p class="
            font-open-sans 
            text-[12px]! 
            text-[#616161]/70
            normal-case! 
            font-semibold 
            tracking-[0.03rem]
            my-4"
          >
            Get the best fried chicken smeared with a lip smacking lemon chili flavor.  
            Check out best deals for fried chicken.
          </p>

          <v-btn class="
            bg-gradient-to-br!
            from-[#FFBA26]
            to-[#FF9A0E]
            flex!
            mt-auto!
            px-9
            py-[1.45rem]!
            rounded-lg
            drop-shadow-[0px_4px_6px_rgba(255,154,14,0.30)]"
          >
            <span class="
              text-white!
              font-bold
              font-sans-pro
              uppercase
              text-[13px]!
              ml-[0.3rem]!
              flex"
            >
              Proceed to order
              <FlFilledIOsArrowRtl class="my-auto ml-1 text-[12px]!" />
            </span>
          </v-btn>
        </div>

        <img
          :src="details2"
          class="
            object-cover
            flex-2
            md:min-w-120
            md:max-w-150
            rounded-tl-md
            rounded-tr-md
            md:rounded-tr-none
            md:rounded-bl-md"
        />
      </div>

      <div class="
        flex 
        flex-col-reverse
        md:flex-row 
        flex-1 
        rounded-md
        shadow-[-4px_6px_15px_rgba(0,0,0,0.15)]
        my-6"
      >
        <div class="
          flex 
          flex-col
          flex-1
          p-4!
          md:p-6!
          lg:p-10!"
        >
          <p class="
            font-sans-pro 
            text-[25px]/7! 
            sm:text-[28px]/9! 
            lg:text-[34px]/10! 
            text-[#353535]
            normal-case! 
            font-black 
            tracking-[0.03rem]
            mt-6"
          >
            Wanna eat hot & spicy <span class="text-[#FFB30E]">Pizza?</span>
          </p>

          <p class="
            font-open-sans 
            text-[12px]! 
            text-[#616161]/70
            normal-case! 
            font-semibold 
            tracking-[0.03rem]
            my-4"
          >
            Pair up with a friend and enjoy the 
            hot and crispy pizza pops. Try it 
            with the best deals.
          </p>

          <v-btn class="
            bg-gradient-to-br!
            from-[#FFBA26]
            to-[#FF9A0E]
            flex!
            mt-auto!
            px-9
            py-[1.45rem]!
            rounded-lg
            drop-shadow-[0px_4px_6px_rgba(255,154,14,0.30)]"
          >
            <span class="
              text-white!
              font-bold
              font-sans-pro
              uppercase
              text-[13px]!
              ml-[0.3rem]!
              flex"
            >
              Proceed to order
              <FlFilledIOsArrowRtl class="my-auto ml-1 text-[12px]!" />
            </span>
          </v-btn>
        </div>

        <img
          :src="details3"
          class="
            object-cover
            flex-2
            md:min-w-120
            md:max-w-150
            rounded-tr-md
            rounded-tl-md
            md:rounded-tl-none
            md:rounded-br-md"
        />
      </div>
    </div>
  </div>

  <div class="
    bg-[url(../assets/cta.jpg)]
    bg-cover
    bg-center
    bg-no-repeat
    justify-center
    py-13
    overflow-hidden!"
  >
    <div className="flex flex-col cta-paddings">
      <p class="
        bg-gray-800/65
        sm:bg-transparent!
        font-sans-pro 
        text-[25px]/7! 
        sm:text-[38px]/10! 
        text-white
        normal-case! 
        font-black 
        text-center
        tracking-[0.03rem]"
      >
        Are you ready to order with the best deals?
      </p>

      <v-btn class="
        bg-gradient-to-br!
        from-[#F17228]
        to-[#F15E28]
        flex!
        max-w-fit!
        mx-auto
        mt-13!
        px-9
        py-[1.45rem]!
        rounded-lg
        drop-shadow-[0px_4px_6px_rgba(255,154,14,0.30)]"
      >
        <span class="
          text-white!
          font-bold
          font-sans-pro
          uppercase
          text-[13px]!
          ml-[0.3rem]!
          flex"
        >
          Proceed to order
          <FlFilledIOsArrowRtl class="my-auto ml-1 text-[12px]!" />
        </span>
      </v-btn>
    </div>
  </div>
</template>
