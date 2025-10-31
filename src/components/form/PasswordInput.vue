<template>
  <div class="d-block position-relative">
    <el-input
      size="medium"
      :type="type"
      :id="Math.floor(Math.random() * 100000000000000)"
      :name="Math.floor(Math.random() * 100000000000000)"
      @focus="handleFocus"
      :autocomplete="Math.floor(Math.random() * 100000000000000)"
      v-model="password"
      :show-password="type == 'password'"
      maxlength="16">
      <template v-if="showGenerate" #suffix>
        <div
          class="pr-1 text-xs cursor-pointer text-gray-400 dark:text-dark-500"
          @click="randomPass()">
          <el-tooltip
            class="box-item"
            effect="dark"
            content="Copied Password"
            trigger="click"
            placement="top">
            <app-icon name="rotate-right"></app-icon>
          </el-tooltip>
        </div>
      </template>
    </el-input>
    <ul v-if="showTips" class="password-list text-gray-500 dark:text-dark-400 text-sm">
      <li
        :class="{
          'is_valid text-green-700 font-medium': contains_eight_characters,
        }">
        <span class="flex items-center">
          <span class="w-auto">
            <app-icon
              type="duotone"
              name="circle-check"
              class="mr-3"></app-icon>
          </span>
          <span class="flex-1">
            {{ $t("component.password_input.min_character_text") }}
          </span>
        </span>
      </li>
      <li :class="{ 'is_valid text-green-700 font-medium': contains_number }">
        <span class="flex items-center">
          <span class="w-auto">
            <app-icon
              type="duotone"
              name="circle-check"
              class="mr-3"></app-icon>
          </span>
          <span class="flex-1">
            {{ $t("component.password_input.number_text") }}
          </span>
        </span>
      </li>
      <li
        :class="{ 'is_valid text-green-700 font-medium': contains_uppercase }">
        <span class="flex items-center">
          <span class="w-auto">
            <app-icon
              type="duotone"
              name="circle-check"
              class="mr-3"></app-icon>
          </span>
          <span class="flex-1">
            {{ $t("component.password_input.upppercase_text") }}
          </span>
        </span>
      </li>
    </ul>
    <div
      class="checkmark_container"
      :class="{ show_checkmark: valid_password }">
      <i class="text-success el-icon-success"></i>
    </div>
  </div>
</template>
<script>
import { CheckCircleIcon } from "@heroicons/vue/solid";
export default {
  props: {
    modelValue: {
      required: true,
    },
    showTips: {
      requred: false,
      default: true,
    },
    showGenerate: {
      requred: false,
      default: true,
    }
  },
  components: {
    CheckCircleIcon,
  },
  data() {
    return {
      type: "text",
      password_length: 0,
      contains_eight_characters: false,
      contains_number: false,
      contains_uppercase: false,
      contains_special_character: false,
      valid_password: false,
      auto_password: "",
      chars: [
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()",
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        "abcdefghijklmnopqrstuvwxyz",
        "0123456789",
        "!@#$%^&*()",
      ],
      passwordLength: [12, 1, 1, 1, 1],
      randomNumber: "",
      i: "",
    };
  },
  computed: {
    password: {
      set(newValue) {
        this.$emit("update:modelValue", newValue);
      },
      get() {
        return this.modelValue;
      },
    },
  },
  methods: {
    handleFocus() {
      setTimeout(() => {
        this.type = "password";
      }, 250);
    },
    randomPass() {
      this.auto_password = "";
      this.chars.forEach((item, index) => {
        for (this.i = 0; this.i < this.passwordLength[index]; this.i++) {
          this.randomNumber = Math.floor(
            Math.random() * this.chars[index].length
          );
          this.auto_password += this.chars[index].substring(
            this.randomNumber,
            this.randomNumber + 1
          );
        }
      });
      navigator.clipboard.writeText(this.auto_password);
      this.password = this.auto_password;
      this.$emit("generate", this.auto_password);
    },
  },
  watch: {
    password() {
      this.password_length = this.password.length;
      const format = /[ !@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

      this.contains_eight_characters = this.password_length > 7;

      this.contains_number = /\d/.test(this.password);
      this.contains_uppercase =
        /[A-Z]/.test(this.password) && /[a-z]/.test(this.password);
      this.contains_special_character = format.test(this.password);

      if (
        this.contains_eight_characters === true &&
        this.contains_uppercase === true &&
        this.contains_number === true
      ) {
        this.valid_password = true;
      } else {
        this.valid_password = false;
      }
    },
  },
};
</script>
<style>
ul.password-list {
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 15px 0 0 0;
  list-style: none;
}

ul.password-list li {
  margin-bottom: 8px;
  position: relative;
}

ul.password-list li:before {
  content: "";
  width: 0%;
  height: 1px;
  background: #fff;
  position: absolute;
  left: 0;
  top: 50%;
  display: block;
  transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

/* Checkmark & Strikethrough --------- */

.is_valid {
  opacity: 0.8;
}

.is_valid:before {
  /*width: 100% !important;*/
}

.checkmark_container {
  border-radius: 50%;
  position: absolute;
  top: 12px;
  right: 35px;
  width: 11px;
  height: 11px;
  visibility: hidden;
  opacity: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: opacity 0.4s ease;
}

.show_checkmark {
  visibility: visible;
  opacity: 1;
}

.checkmark {
  width: 100%;
  height: 100%;
  fill: none;
  stroke: white;
  stroke-width: 15;
  stroke-linecap: round;
  stroke-dasharray: 180;
  stroke-dashoffset: 180;
}

.checked {
  animation: draw 0.5s ease forwards;
}

@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}
</style>
