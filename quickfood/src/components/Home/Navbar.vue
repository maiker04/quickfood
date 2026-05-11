<script>
import image from "../../assets/logo.png"

export default {
  data() {
    return {
      drawer: false,
      image: image,
    };
  },
  methods: {
    toggleDrawer() {
      this.drawer = !this.drawer;
    },
  },
};
</script>

<template>
  <v-app class="fixed! z-30!">
    <!-- App Bar -->
    <v-app-bar app dense class="app-paddings max-h-[3.8rem]! flex! content-center! w-full!">
      <!-- App Bar actions -->
      <v-btn icon @click="toggleDrawer" class="grid! lg:hidden!">
        <v-icon>mdi-menu</v-icon>
      </v-btn>

      <img :src="image" class="w-[8rem]! lg:w-[9.5rem]! mr-auto! mb-[0.4rem]!"/>

      <div class="mr-auto! ml-[0.5rem]! mb-0! lg:mb-[0.3rem]! hidden! md:flex!">
        <p class="
          font-sans-pro 
          font-bold 
          text-[11px]! 
          lg:text-[13.5px]! 
          text-[#424242]! 
          mr-[0.35rem]! 
          tracking-wider 
          hidden 
          lg:block"
        >
          Deliver to:
        </p>

        <v-icon icon="mdi-map-marker" class="text-[17px]! text-[#FFB30E] mt-0! lg:mt-0.5! mr-[0.35rem]!" />

        <p class="font-open-sans text-[10px]! lg:text-[13px]! text-[#424242]! tracking-[0.04em]">
          Current Location 
          <span class="font-bold tracking-[0.092em]">
            San Cristóbal
          </span>
        </p>
      </div>

      <div class="max-w-[30rem]! flex my-auto!">
        <v-text-field
          variant="plain"
          density="compact"
          single-line
          class="w-[7.6rem]! h-[1rem] mb-7.5! hidden! lg:grid!"
        >
          <template v-slot:label>
            <v-icon icon="mdi-magnify" class="text-[18px]! text-[#FFB800]" /> 
            <span>
              <strong class="text-[#424242]! font-bold font-sans-pro text-[14.5px]! ml-[0.3rem]!">
                Search Food
              </strong>
            </span>
          </template>
        </v-text-field>

        <v-btn class="
          capitalize! 
          m-auto! 
          mr-[0.15rem]! 
          mb-[0.45rem]! 
          rounded-[0.4rem] 
          shadow-lg! 
          shadow-[#ffae0064] 
          hidden!
          min-[500px]:grid!"
        >
          <span class="
            text-transparent 
            font-sans-pro 
            text-[13px]! 
            bg-clip-text 
            font-extrabold 
            bg-gradient-to-r 
            from-[#FFB800] 
            to-[#FF8A00]"
          >
            <v-icon icon="mdi-account" class="text-[18px]! text-[#FFB800]" />
            Login
          </span>
        </v-btn>
      </div>
    </v-app-bar>

    <!-- Side Navigation Drawer -->
    <v-navigation-drawer
      v-model="drawer"
      app
      temporary
      class="lg:hidden! top-15!"
    >
      <v-list dense class="flex! flex-col h-full!">
        <v-list-item>
          <v-text-field
            variant="plain"
            density="compact"
            single-line
            class="w-[7.6rem]! h-[1rem] mb-7.5!"
          >
            <template v-slot:label>
            <v-icon icon="mdi-magnify" class="text-[18px]! text-[#FFB800]" /> 
              <span>
                <strong class="text-[#424242]! font-bold font-sans-pro text-[14.5px]! ml-[0.3rem]!">
                  Search Food
                </strong>
              </span>
            </template>
          </v-text-field>
        </v-list-item>

        <div class="mt-auto!">
          <v-list-item>
            <v-btn class="capitalize! shadow-none! bg-white! pl-0! inline-grid! min-[500px]:hidden!">
              <span class="
                text-transparent 
                font-sans-pro 
                text-[13px]! 
                bg-clip-text 
                font-extrabold 
                bg-gradient-to-r 
                from-[#FFB800] 
                to-[#FF8A00]"
              >
                <v-icon icon="mdi-account" class="text-[18px]! text-[#FFB800]" />
                Login
              </span>
            </v-btn>
          </v-list-item>

          <v-list-item>
            <p class="
              font-open-sans 
              text-[10px]! 
              lg:text-[13px]! 
              text-[#424242]! 
              tracking-[0.04em] 
              block! 
              md:hidden!"
            >
              <v-icon icon="mdi-map-marker" class="text-[17px]! text-[#FFB30E] mt-0! lg:mt-0.5! mr-[0.35rem]!" />
              Current Location 
              <span class="font-bold tracking-[0.092em]">
                San Cristóbal
              </span>
            </p>
          </v-list-item>
        </div>
      </v-list>
    </v-navigation-drawer>
  </v-app>
</template>
