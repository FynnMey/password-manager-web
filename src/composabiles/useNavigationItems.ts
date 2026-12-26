import {NavigationLinkProps} from "@/types/navigation/NavigationLinkProps"
import {useUserStore} from "@/stores/userStore"
import {storeToRefs} from "pinia"
import {computed, Ref} from "vue";

const userStore = useUserStore()
const { isAdmin, isPremium } = storeToRefs(userStore)

export const useNavigationItems: Ref<NavigationLinkProps[]> = computed(() => [
  {
    label: "Dashboard",
    icon: "dashboard",
    link: "/#"
  },
  {
    label: "Profil",
    caption: "Benutzerkonto & Einstellungen",
    icon: "person",
    link: "/#/profile"
  },
  ...(isAdmin.value ? [
    {
      label: "Code erstellen",
      caption: "Premium code",
      icon: "diamond",
      link: "/#/premium/create"
    },
    {
      label: "User erstellen",
      caption: "neuen user",
      icon: "add",
      link: "/#/create/user"
    },
    {
      label: "Alle User",
      caption: "alle user",
      icon: "list",
      link: "/#/admin/allUsers"
    },
    {
      label: "App Version",
      icon: "label",
      link: "/#/admin/updateAppVersion"
    },
  ] : []),
  ...(isPremium.value ? [
    {
      label: "Password Generator",
      icon: "key",
      link: "/#/create/passwordGenerator"
    },
  ] : []),
  {
    label: "Logout",
    icon: "logout",
    link: "/#/logout"
  },
]);
