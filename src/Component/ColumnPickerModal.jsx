import React from "react";
import Store from "../Store";
const ColumnPickerModal = ({ open, onClose, onSelect }) => {
  if (!open) return null;
  
  
   
  return (


            <div
          style={{
            position: "absolute",
            
            transform: "translate(-50%, -50%)",
            background: "#fff",
            boxShadow: "0 6px 24px rgba(0,0,0,0.2)",
            padding: 20,
            borderRadius: 8,
            zIndex: 2000,
            width: 300,
            left : 800,
            top : 250,
            height : 300,
            overflowY: "auto",
          }}
        >
          <button onClick={onClose} style={{ position: "absolute", right: 12, top: 12, border: "none", background: "red", fontSize: 18 , padding:4, }}>
            ✕
          </button>

          <h3 style={{ marginBottom: 12 }}></h3>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {(Store.columns || []).map((col, idx) => (
              <li
                key={idx}
                onClick={() => onSelect(col)}
                className="hover:scale-110 transition-transform duration-300 bg-gray-700 "
                style={{
                  padding: "8px 10px",
                  cursor: "pointer",
                  
                  
                }}
                              >
                {col}
              </li>
            ))}
          </ul>
        </div>

//     <div
//   className="fixed inset-0 flex items-center justify-center"

//   style={{
//     backgroundColor: "transparent",
//     zIndex: 9999, // ✅ ensures it's above everything
//     position: "fixed", // ✅ enforce fixed positioning
//     top: 0,
//     left: 0,
//     width: "100%",
//     height: "100%",
//   }}
// >
//   <div
//     className="bg-white p-4 rounded shadow-md w-64"
//     style={{ zIndex: 10000 }} // ✅ inner box above backdrop
//   >
//     <h3 className="text-lg mb-2">Select Column</h3>
//     {Store.columns.length === 0 ? (
//       <div className="text-sm text-gray-500">No columns found.</div>
//     ) : (
//       <ul>
//         {Store.columns.map((col, idx) => (
//           <li
//             key={idx}
//             className="p-2 cursor-pointer hover:bg-gray-200"
//             onClick={() => onSelect(col)}
//           >
//             {col}
//           </li>
//         ))}


//       </ul>
//     )}
//     <button
//       onClick={onClose}
//       className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
//     >
//       Close
//     </button>
//   </div>
// </div>

   
  );
};

export default ColumnPickerModal;
