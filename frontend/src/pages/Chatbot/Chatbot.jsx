import DashboardLayout from "../../layouts/DashboardLayout";

import ChatHeader from "./components/ChatHeader";
import ChatMessages from "./components/ChatMessages";
import ChatInput from "./components/ChatInput";
import SuggestionCards from "./components/SuggestionCards";

export default function Chatbot() {
  return (
    <DashboardLayout>

      <ChatHeader />

      <SuggestionCards />

      <ChatMessages />

      <ChatInput />

    </DashboardLayout>
  );
}