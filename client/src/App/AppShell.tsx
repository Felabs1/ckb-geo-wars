import React from "react";
import Header from "../components/Header";
import ToastContainer from "../components/ToastContainer";
import MainContent from "./MainContent";

const AppShell: React.FC = () => (
  <div className="min-h-screen flex flex-col h-screen overflow-hidden">
    <Header />
    <MainContent />
    <ToastContainer />
  </div>
);

export default AppShell;
