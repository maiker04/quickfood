<script>
import { FaBandsFacebook } from '@kalimahapps/vue-icons';
import { FaBandsInstagram } from '@kalimahapps/vue-icons';
import { FaBandsSquareXTwitter } from '@kalimahapps/vue-icons';

export default {
  components: {
    FaBandsFacebook,
    FaBandsInstagram,
    FaBandsSquareXTwitter,
  },
};
</script>

<template>
    <div class="
      app-paddings
      bg-[#212121]"
    >
      <div class="
        flex
        flex-col
        md:flex-row
        py-12!"
      >
        <div class="
          flex
          flex-col
          sm:flex-row
          justify-center
          text-center!
          md:text-left!
          flex-1
          mx-auto!
          md:mr-auto!
          gap-8
          md:gap-1
          lg:gap-0"
        >
          <div class="
            flex
            flex-col
            md:mr-auto!"
          >
            <p class="
              font-sans-pro 
              text-[16px]! 
              text-white
              capitalize! 
              font-bold 
              tracking-[0.03rem]
              mb-3
              md:mb-7"
            >
              Company
            </p>

            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              About us
            </a>
            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              Team
            </a>
            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              Careers
            </a>
            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              Blog
            </a>
          </div>

          <div class="
            flex
            flex-col
            md:mr-auto!"
          >
            <p class="
              font-sans-pro 
              text-[16px]! 
              text-white
              capitalize! 
              font-bold 
              tracking-[0.03rem]
              mb-3
              md:mb-7"
            >
              Contact
            </p>

            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              Help & Support
            </a>
            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              Partner with us
            </a>
            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              Ride with us
            </a>
          </div>

          <div class="
            flex
            flex-col
            md:mr-auto!"
          >
            <p class="
              font-sans-pro 
              text-[16px]! 
              text-white
              capitalize! 
              font-bold 
              tracking-[0.03rem]
              mb-3
              md:mb-7"
            >
              Legal
            </p>

            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              Terms & Conditions
            </a>
            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              Refund & Cancellation
            </a>
            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              Privacy Policy
            </a>
            <a href="#" class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              capitalize! 
              tracking-[0.03rem]
              mb-1"
            >
              Cookie Policy
            </a>
          </div>
        </div>

        <div class="
          flex
          flex-col
          flex-1
          justify-center"
        >
          <div class="
            mx-auto!
            md:mr-0!
            md:ml-auto!
            mt-10!
            md:mt-0!
            text-center
            md:text-left!"
          >
            <p class="
              font-sans-pro 
              text-[14px]! 
              text-[#F5F5F5]
              uppercase! 
              font-bold 
              tracking-[0.03rem]
              mb-7"
            >
              Follow us
            </p>

            <div class="
              flex
              flex-row
              justify-center
              md:justify-start!
              gap-3"
            >
              <a href="#">
                <FaBandsInstagram class="my-auto text-[19px]! text-[#F5F5F5]" />
              </a>
              <a href="#">
                <FaBandsFacebook class="my-auto text-[19px]! text-[#F5F5F5]" />
              </a>
              <a href="#">
                <FaBandsSquareXTwitter class="my-auto text-[19px]! text-[#F5F5F5]" />
              </a>
            </div>

            <p class="
              font-open-sans 
              text-[14px]! 
              text-[#BBBBBB]
              normal-case! 
              font-bold 
              tracking-[0.03rem]
              my-7"
            >
              Receive exclusive offers in your mailbox
            </p>

            <v-container class="flex flex-col md:flex-row gap-2 p-0! w-full md:w-80! lg:w-100!">
              <v-text-field 
                density="compact"
                hide-details="auto"
                single-line
                class="mt-1 mb-[0.2rem]! bg-[#424242] rounded-lg"
              >
                <template v-slot:label>
                  <v-icon icon="mdi-email" class="text-[23px]! text-[#ADADAD]" />
                  <span class="
                    text-[#ADADAD]!
                    font-open-sans
                    text-[14.5px]!"
                  >
                    Enter Your Email
                  </span>
                </template>
              </v-text-field>

              <v-btn class="
                bg-gradient-to-br!
                from-[#FFB800]
                to-[#FF8A00]
                flex!
                px-6
                py-[1.25rem]!
                my-auto!"
              >
                <span class="
                  text-white!
                  font-bold
                  font-sans-pro
                  capitalize
                  text-[13px]!"
                >
                  Subscribe
                </span>
              </v-btn>
            </v-container>
          </div>
        </div>
      </div>
    </div>
</template>