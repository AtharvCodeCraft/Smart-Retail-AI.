import {
  LayoutDashboard,
  PackageSearch,
  History,
  BarChart3,
  Bot,
  Settings,
  User,
  LogOut,
} from "lucide-react";

export const navigation = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Product AI",
    path: "/product-ai",
    icon: PackageSearch,
  },
  {
    title: "History",
    path: "/history",
    icon: History,
  },
  {
    title: "Analytics",
    path: "/analytics",
    icon: BarChart3,
  },
  {
    title: "Chatbot",
    path: "/chatbot",
    icon: Bot,
  },
  {
    title: "Profile",
    path: "/profile",
    icon: User,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export const logoutItem = {
  title: "Logout",
  icon: LogOut,
};