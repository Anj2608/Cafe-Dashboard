import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardOverview from "../components/DashboardOverview";
import Expenses from "./Expenses";
import Report from "./Report";
import Categories from "./Categories";
import MenuManagement from "./MenuManagement";
import Orders from "./Orders";
import Revenue from "./Revenue";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderedContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />;

      case "menu":
        return <MenuManagement />;

      case "order":
        return <Orders />;

      case "expenses":
        return <Expenses />;
      
      case "revenue":
        return <Revenue/>;

      case "categories":
        return <Categories />;

      case "report":
        return <Report />;


      default:
        return <DashboardOverview />;
    }
  };

  return (
    <>
      <div className="min-h-screen bg-[#f7f1e8]">
        {/* NAVBAR */}
        <Navbar />

        {/* SIDEBAR */}
        <div className="flex">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

          <main className="flex-1 p-8">{renderedContent()}</main>
        </div>
      </div>
    </>
  );
}
