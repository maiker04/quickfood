<script>
import { ref } from 'vue';
import { FaMotorcycle, FaBagShopping } from '@kalimahapps/vue-icons';

//const selected = ref()

export default {
  components: { 
    FaMotorcycle,
    FaBagShopping
  },
  data() {
    return {
      selected: 'delivery'
    }
  },
  methods: {
    setSelected(option) {
      this.selected = option;
    }
  }
};
</script>

<template>
  <div class="
    mt-[1.3rem]!
    mb-0!
    lg:mb-[6.1rem]!
    w-full
    md:w-[575px]
    lg:w-[625px]
    xl:w-[675px]
    z-20"
  >
    <div class="bg-white rounded-[12px] flex flex-col">
      <div class="flex space-x-1! mx-2! md:mx-5! my-2! md:my-5!">
        <label
          :key="delivery"
          :class="[
            'flex',
            'px-[1.25rem]!',
            'py-[0.3rem]!',
            'rounded-[6px]',
            'cursor-pointer',
            'transition-all',
            'duration-300',
            selected === 'delivery' ? 'bg-[#F17228]/10' : 'bg-transparent']"
        >
          <input
            type="radio"
            name="radioGroup"
            v-model="selected"
            value="delivery"
            class="hidden"
          />
          <FaMotorcycle :class="[
            'm-auto!',
            'mr-[0.6rem]!',
            'text-[15.5px]!',
            selected === 'delivery' ? 'text-[#F17228]' : 'text-[#757575]']"
          />
          
          <p :class="[
            'font-sans-pro',
            'font-bold',
            'text-[14px]!',
            'tracking-[0.035rem]',
            selected === 'delivery' ? 'text-[#F17228]' : 'text-[#757575]']"
          >
            Delivery
          </p>
        </label>

        <label
          :key="pickup"
          :class="[
            'flex',
            'px-[1.25rem]!',
            'py-[0.3rem]!',
            'rounded-[6px]',
            'cursor-pointer',
            'transition-all',
            'duration-300',
            selected === 'pickup' ? 'bg-[#F17228]/10' : 'bg-transparent']"
        >
          <input
            type="radio"
            name="radioGroup"
            v-model="selected"
            value="pickup"
            class="hidden"
          />
          <FaBagShopping :class="[
            'm-auto!',
            'mr-[0.6rem]!',
            'text-[15.5px]!',
            selected === 'pickup' ? 'text-[#F17228]' : 'text-[#757575]']"
          />

          <p :class="[
            'font-sans-pro',
            'font-bold',
            'text-[14px]!',
            'tracking-[0.035rem]',
            selected === 'pickup' ? 'text-[#F17228]' : 'text-[#757575]']"
          >
            Pickup
          </p>
        </label>
      </div>
      <v-divider class="border! border-[#aaaaaa]"></v-divider>
      
      <v-container class="flex flex-col md:flex-row px-2! md:px-5! py-2! md:py-5!">
        <v-text-field 
          density="compact"
          hide-details="auto"
          single-line
          class="mx-1 mt-1 mb-[0.4rem]!"
        >
          <template v-slot:label>
            <v-icon icon="mdi-map-marker" class="text-[23px]! text-[#FF7474]" />
            <span class="
              text-[#575757]!
              font-open-sans
              text-[14.5px]!"
            >
              Enter Your Address
            </span>
          </template>
        </v-text-field>

        <v-btn class="
          bg-gradient-to-r!
          from-[#FF7A7A]
          to-[#F65900]
          flex!
          px-9
          py-[1.45rem]!"
        >
          <v-icon icon="mdi-magnify" class="text-[15px]! text-white m-auto!" />
          <span class="
            text-white!
            font-bold
            font-sans-pro
            capitalize
            text-[13px]!
            ml-[0.3rem]!"
          >
            Find Food
          </span>
        </v-btn>
      </v-container>
    </div>
  </div>
</template>