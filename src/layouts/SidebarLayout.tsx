import React from "react";
import Sidebar from "../components/Sidebar";
import { Bell } from "lucide-react";

type Props = {
  children: React.ReactNode;
};

export default function SidebarLayout({ children }: Props) {
  console.log("using Sidebar Layout");
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar (left) */}
      <Sidebar />

      {/* Main Content (right) */}
      <div className="w-full">
        <div className="flex border w-full h-18 justify-between items-center px-6 py-2 bg-white">
          <div>
            <h1 className="text-blue-900 font-bold text-xl">
              Welcome to Role Based Access Control System
            </h1>
            <p className="text-gray-500">Virtual University of Pakistan</p>
          </div>
          <Bell size={16} />
        </div>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
