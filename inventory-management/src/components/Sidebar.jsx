export default function Sidebar({activeTab , setActiveTab}) {
  const sidebarTabs = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: "📊",
    },
    {
      id:"menu",
      name:"Menu Management",
      icon:"≡",
    },
    {
      id:"order",
      name:"Order Management",
      icon:"📋"
    },
    {
      id: "expenses",
      name: "Expenses",
      icon: "💰",
    },
    {
      id: "revenue",
      name: "Revenue Management",
      icon: "📈",
    },
    
    // {
    //   id: "categories",
    //   name: "Categories",
    //   icon: "📁",
    // },
    // {
    //   id: "report",
    //   name: "Reports",
    //   icon: "📈",
    // },
  ];

  return <>
    <aside className="w-64 min-h-[calc(100vh-80px)] bg-[#2b1a12] text-white p-5">

        <h2 className="text-xl font-semibold mb-8">Cafe Management</h2>

        {sidebarTabs.map((item)=>(
            <button
            key={item.id}
            onClick={()=>setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 text-left px-4 py-3 rounded-lg mb-2 transition ${
            activeTab === item.id
              ? "bg-[#c8945b]"
              : "hover:bg-[#43291d]"
          }`}
            >
                <span>{item.icon}</span>
                <span>{item.name}</span>
            </button>
        ))}

    </aside>
  </>;
}
