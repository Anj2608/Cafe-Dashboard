import { useEffect, useState } from "react";
import config from "../config";
import toast from "react-hot-toast";

export default function MenuTable({ refreshMenu, onEdit }) {
  const [menu, setMenu] = useState([]);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // GET ALL MENUS
  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const response = await fetch(`${config.API_BASE_URL}/menu`);

        if (!response.ok) {
          throw new Error(`Failed to fetch menus: ${response.status}`);
        }

        const data = await response.json();
        // console.log('menu data',data)
        setMenu(data.data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchMenus();
  }, [refreshMenu]);

  const serverUrl = new URL(config.API_BASE_URL).origin;
  // console.log('serverURL', serverUrl);

  const handleMenuDelete = async (item) => {
    try {
      setDeletingId(item._id);
      setError("");

      const response = await fetch(`${config.API_BASE_URL}/menu/${item._id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("failed to delete menu");
      }

      setMenu((current) =>
        current.filter((menuItem) => menuItem._id !== item._id),
      );

      toast.success("menu deleted successfully");
    } catch (error) {
      setError(error.message);
      toast.error(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    // <div className="bg-white rounded-xl shadow p-6">
    //   <h2 className="text-xl font-semibold mb-5">All Menu Items</h2>
    //   {error && <p className="text-red-600">{error}</p>}

    //   <div className="overflow-x-auto">
        // <table className="w-full">
        //   <thead>
        //     <tr className="border-b text-left">
        //       <th className="py-3">Name</th>
        //       <th className="py-3">Price</th>
        //       <th className="py-3">Category</th>
        //       <th className="py-3">Description</th>
        //       <th className="py-3">Preview</th>
        //       <th className="py-3">Actions</th>
        //     </tr>
        //   </thead>
        //   <tbody>
        //     {menu.length === 0 ? (
        //       <tr>
        //         <td colSpan={6} className="py-8 text-center text-gray-500">
        //           No menu to show
        //         </td>
        //       </tr>
        //     ) : (
        //       menu.map((item) => (
        //         <tr key={item._id} className="border-b">
        //           <td className="py-4">{item.name}</td>
        //           <td className="py-4">
        //             {item.currency} {item.price}
        //           </td>
        //           <td className="py-4">{item.category}</td>
        //           <td className="py-4">{item.description}</td>
        //           <td className="py-4">
        //             {item.image && (
        //               <img
        //                 src={`${serverUrl}${item.image}`}
        //                 alt={item.name}
        //                 className="w-16 h-16 object-cover rounded-lg"
        //               />
        //             )}
        //           </td>
        //           <td className="py-4">
        //             <div className="flex gap-5">
        //               <button
        //                 type="button"
        //                 className="px-4 py-1 rounded bg-green-600 hover:bg-green-700 text-white"
        //                 onClick={() => onEdit(item)}
        //               >
        //                 Edit
        //               </button>

        //               <button
        //                 type="button"
        //                 className="px-4 py-1 rounded bg-red-600 hover:bg-red-700 text-white"
        //                 onClick={() => handleMenuDelete(item)}
        //               >
        //                 {deletingId === item._id ? "Deleting..." : "Delete"}
        //               </button>
        //             </div>
        //           </td>
        //         </tr>
        //       ))
        //     )}
        //   </tbody>
        // </table>
    //   </div>
    // </div>

    <div className="bg-white rounded-xl shadow p-4 sm:p-6">
  <h2 className="text-xl font-semibold mb-5">All Menu Items</h2>
  {error && <p className="mb-4 text-red-600">{error}</p>}

  {menu.length === 0 ? (
    <p className="py-8 text-center text-gray-500">No menu to show</p>
  ) : (
    <>
      {/* Mobile */}
      <div className="space-y-4 md:hidden">
        {menu.map((item) => (
          <div key={item._id} className="rounded-lg border p-4">
            <div className="flex gap-4">
              {item.image && (
                <img
                  src={`${serverUrl}${item.image}`}
                  alt={item.name}
                  className="h-20 w-20 shrink-0 rounded-lg object-cover"
                />
              )}

              <div className="min-w-0">
                <h3 className="font-semibold break-words">{item.name}</h3>
                <p className="text-sm text-gray-600">{item.category}</p>
                <p className="font-medium">
                  {item.currency} {item.price}
                </p>
              </div>
            </div>

            <p className="mt-3 break-words text-sm text-gray-700">
              {item.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onEdit(item)}
                className="rounded bg-green-600 px-4 py-2 text-white"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleMenuDelete(item)}
                disabled={deletingId !== null}
                className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
              >
                {deletingId === item._id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Tablet and desktop: put your existing table here */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[850px] table-fixed">
      
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">Name</th>
              <th className="py-3">Price</th>
              <th className="py-3">Category</th>
              <th className="py-3">Description</th>
              <th className="py-3">Preview</th>
              <th className="py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {menu.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-gray-500">
                  No menu to show
                </td>
              </tr>
            ) : (
              menu.map((item) => (
                <tr key={item._id} className="border-b">
                  <td className="py-4">{item.name}</td>
                  <td className="py-4">
                    {item.currency} {item.price}
                  </td>
                  <td className="py-4">{item.category}</td>
                  <td className="py-4">{item.description}</td>
                  <td className="py-4">
                    {item.image && (
                      <img
                        src={`${serverUrl}${item.image}`}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    )}
                  </td>
                  <td className="py-4">
                    <div className="flex gap-5">
                      <button
                        type="button"
                        className="px-4 py-1 rounded bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => onEdit(item)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="px-4 py-1 rounded bg-red-600 hover:bg-red-700 text-white"
                        onClick={() => handleMenuDelete(item)}
                      >
                        {deletingId === item._id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        
        </table>
      </div>
    </>
  )}
</div>
  );
}
