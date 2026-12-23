import {NavigationLinkProps} from "@/types/navigation/NavigationLinkProps"
import {useUserStore} from "@/stores/userStore"
import {storeToRefs} from "pinia"
import {computed, Ref} from "vue";

const userStore = useUserStore()
const { isAdmin } = storeToRefs(userStore)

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
  ] : []),
  {
    label: "Logout",
    icon: "logout",
    link: "/#/logout"
  },
]);
