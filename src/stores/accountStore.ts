import { defineStore } from 'pinia'

export type AccountType = 'LDAP' | 'Локальная'

export interface LabelItem {
  text: string
}

export interface Account {
  id: number
  label: LabelItem[]
  rawLabel: string
  type: AccountType | ''
  login: string
  password: string | null
  errors: Partial<Record<'type' | 'login' | 'password', boolean>>
}

export const useAccountStore = defineStore('accountStore', {
  state: () => ({
    accounts: [] as Account[],
  }),

  actions: {
    addAccount() {
      const newAccount: Account = {
        id: Date.now(),
        label: [],
        rawLabel: '',
        type: '',
        login: '',
        password: null,
        errors: {},
      }
      this.accounts.push(newAccount)
    },

    removeAccount(id: number) {
      this.accounts = this.accounts.filter(acc => acc.id !== id)
    },

    updateField(id: number, field: keyof Account, value: any) {
      const acc = this.accounts.find(a => a.id === id)
      if (!acc) return

      if (field === 'type') {
        acc.type = value
        if (value === 'LDAP') acc.password = null
      } else if (field === 'rawLabel') {
        acc.rawLabel = value
        acc.label = this.parseLabel(value)
      } else {
        // @ts-expect-error
        acc[field] = value
      }

      this.validateAccount(acc)
    },

    parseLabel(labelString: string): LabelItem[] {
      return labelString
          .split(';')
          .map(s => s.trim())
          .filter(Boolean)
          .map(s => ({ text: s }))
    },

    validateAccount(account: Account) {
      const errors: Account['errors'] = {}

      if (!account.login.trim()) errors.login = true
      if (account.type === '') errors.type = true
      if (account.type === 'Локальная' && (!account.password || !account.password.trim())) {
        errors.password = true
      }

      account.errors = errors
      return Object.keys(errors).length === 0
    },

    saveAccount(id: number) {
      const acc = this.accounts.find(a => a.id === id)
      if (!acc) return false
      return this.validateAccount(acc)
    },
  },

  persist: true,
})
