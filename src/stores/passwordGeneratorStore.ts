import { defineStore } from "pinia"
import { usePassword } from "@/composabiles/usePassword"
import { PasswordGeneratorStore } from "@/types/store/PasswordGeneratorStore"
import { PasswordOptions } from "@/types/passwordGenerator/PasswordOptions"

const DEFAULT_LENGTH = 16
const DEFAULT_OPTIONS: PasswordOptions = {
  capitalLetters: true,
  smallLetters: true,
  numbers: true,
  specialCharacters: true,
}

export const usePasswordGeneratorStore = defineStore('passwordGeneratorStore', {
  state: (): PasswordGeneratorStore => ({
    currentPassword: "",
    history: [],
    length: DEFAULT_LENGTH,
    options: { ...DEFAULT_OPTIONS },
  }),

  actions: {
    generatePassword(
      length?: number,
      options?: PasswordOptions,
      addToHistory = true
    ) {
      const { generatePassword } = usePassword()
      const pass = generatePassword(length ?? this.length, options ?? this.options)
      this.currentPassword = pass

      if (addToHistory && pass && this.history[0] !== pass) {
        this.history = [pass, ...this.history]
      }
    },

    commitCurrentToHistory() {
      if (this.currentPassword && this.history[0] !== this.currentPassword) {
        this.history = [this.currentPassword, ...this.history]
      }
    },

    setLength(length: number, addToHistory = true) {
      this.length = length
      this.generatePassword(this.length, this.options, addToHistory)
    },

    setOption<K extends keyof PasswordOptions>(key: K, value: PasswordOptions[K]) {
      const nextOptions: PasswordOptions = {
        ...this.options,
        [key]: value,
      }

      const hasAtLeastOneOption = Object.values(nextOptions).some(Boolean)
      if (!hasAtLeastOneOption) {
        return
      }

      this.options = nextOptions
      this.generatePassword(this.length, this.options, true)
    },

    clearHistory() {
      this.history = []
    },
  },

  persist: true,
})
