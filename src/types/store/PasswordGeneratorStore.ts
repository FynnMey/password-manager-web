import { PasswordOptions } from "@/types/passwordGenerator/PasswordOptions"

export type PasswordGeneratorStore = {
  currentPassword: string
  history: string[]
  length: number
  options: PasswordOptions
}
