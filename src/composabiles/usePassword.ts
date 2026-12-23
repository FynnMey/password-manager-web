import {PasswordOptions} from "@/types/passwordGenerator/PasswordOptions"

const CHAR_SETS = {
  capitalLetters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  smallLetters: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  specialCharacters: '!@#$%^&*()_+~`|}{[]:?><,./-=',
} as const

const DEFAULT_OPTIONS: PasswordOptions = {
  capitalLetters: true,
  smallLetters: true,
  numbers: true,
  specialCharacters: true,
}

const getSecureRandomInt = (max: number): number => {
  const array = new Uint32Array(1)
  const limit = Math.floor(0x100000000 / max) * max

  let value: number
  do {
    crypto.getRandomValues(array)
    value = array[0] ?? 0
  } while (value >= limit)

  return value % max
}

export const usePassword = () => {
  const generatePassword = (
    length = 15,
    options: PasswordOptions = DEFAULT_OPTIONS
  ): string => {
    const activePools: string[] = []
    if (options.capitalLetters) activePools.push(CHAR_SETS.capitalLetters)
    if (options.smallLetters) activePools.push(CHAR_SETS.smallLetters)
    if (options.numbers) activePools.push(CHAR_SETS.numbers)
    if (options.specialCharacters) activePools.push(CHAR_SETS.specialCharacters)

    if (activePools.length === 0 || length <= 0) {
      return ''
    }

    const result: string[] = []

    for (const pool of activePools.slice(0, length)) {
      result.push(pool.charAt(getSecureRandomInt(pool.length)))
    }

    const allChars = activePools.join('')
    for (let i = result.length; i < length; i++) {
      result.push(allChars.charAt(getSecureRandomInt(allChars.length)))
    }

    for (let i = result.length - 1; i > 0; i--) {
      const j = getSecureRandomInt(i + 1)
      const current = result[i]
      const swap = result[j]
      if (current !== undefined && swap !== undefined) {
        result[i] = swap
        result[j] = current
      }
    }

    return result.join('')
  }

  return {
    generatePassword,
  }
}
