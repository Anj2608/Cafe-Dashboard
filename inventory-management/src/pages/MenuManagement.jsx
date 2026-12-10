import { useState } from "react";
import MenuForm from "../components/MenuForm";
import MenuTable from "../components/MenuTable";

export default function MenuManagement() {
    const [editingMenu, setEditingMenu] = useState(null);
    const [refreshMenu, setRefreshMenu] = useState(false);

    const handleAddMenu = () => {
        setEditingMenu(null);
        setRefreshMenu((prev) => !prev)
    }

  return (
    <>
      <h1 className="text-3xl font-bold text-[#2b1a12]">Menu Management</h1>

      <p className="mt-2 text-gray-600">Manage menu </p>

      <div className="mt-8">
        <MenuForm 
        editingMenu={editingMenu}
        onMenuAdd={handleAddMenu}
        onCancelEdit={()=> setEditingMenu(null)}
        />
      </div>

      <div className="mt-8">
        <MenuTable 
        refreshMenu={refreshMenu}
        onEdit={setEditingMenu}
        />
      </div>
    </>
  );
}
