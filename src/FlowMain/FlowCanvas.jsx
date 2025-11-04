import React, { useEffect ,useState} from "react";
import { observer } from "mobx-react";
import Swal from "sweetalert2";
import Store from "../Store";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

const FlowCanvas = observer(() => {

  const [showPopup, setShowPopup] = useState(false);
   


 useEffect(() => {
  if (!Store.selectedvalue) return;

  const field = encodeURIComponent(Store.selectedvalue);

  fetch(`http://localhost:4000/values/${field}`)
    .then((res) => res.json())
    .then((result) => {
      console.log("field" , field)
      console.log("Fetched result:", result);
      // ✅ Only assign array
      if (Array.isArray(result)) {
        Store.selectedArray = result;
      } else if (result && Array.isArray(result.values)) {
        Store.selectedArray = result.values; // handle {values: [...]} case
      } else {
        Store.selectedArray = [];
      }
    })
    .catch((err) => console.error("❌ Fetch error:", err));
}, [Store.selectedvalue]);

  
 
  


  const handleAddRule = () => {
    setShowPopup(true);
  };

  

 

  const handleInputChange = (field, value) => {
    Store.editrow[field] = value; // MobX automatically tracks this
     const index = Store.columnvalue.findIndex((row) => row.id === Store.editrow.id);
     
     if(field == "SelectAttribute")
     {
      Store.selectedvalue = value
     }

  if (index !== -1) {
    Store.columnvalue[index][field] = value;
  }
  };

  

 
 
  
  return (
    <div className="relative">
      <div className="p-6 w-full h-full bg-white flex flex-col gap-6 rounded-4">
        <h2 className="text-lg font-semibold text-gray-800">Rules & Groups</h2>

        <div className="overflow-x-auto overflow-y-auto max-h-[500px] relative border rounded-lg p-3">
          <table className="w-full border-collapse table-fixed">
            <thead
              className="text-gray-800"
              style={{
                position: "sticky",
                top: 0,
                zIndex: 50,
                backgroundColor: "#2563eb",
                color: "#fff",
              }}
            >
              <tr className="rounded-4">
                {Store.value.map((col) => (
                  <th
                    key={col}
                    className="px-3 py-2 border font-medium text-sm text-center"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody> 

               
                  {Store.activemainpopup && (
  Store.columnvalue.map((val) => (
    <tr key={val.id} id={val.id} className="hover:bg-gray-50">
      <td className="px-3 py-2 border text-center">{val.ConditionSetId}</td>
      <td className="px-3 py-2 border text-center">{val.RuleId}</td>
      <td className="px-3 py-2 border text-center">{val.ConditionId}</td>
      <td className="px-3 py-2 border text-center">{val.SelectAttribute}</td>
      <td className="px-3 py-2 border text-center">{val.Condition}</td>
      <td className="px-3 py-2 border text-center">{val.SelectValue}</td>
      <td className="px-3 py-2 border text-center">{val.Flag}</td>
      <td className="px-3 py-2 border text-center">
        <div className="flex justify-center gap-3">
          <button

          onClick={handleAddRule}
            className="text-blue-600 hover:text-blue-800"
            title="Edit Rule"
          >
            <FaEdit />
          </button>
          <button
            className="text-red-600 hover:text-red-800"
            title="Delete Rule"
          >
            <FaTrash />
          </button>
        </div>
      </td>
    </tr>
  ))
)}


                    
                             
              
            </tbody>
          </table>
        </div>

        {showPopup && Store.editrow && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4">Edit Row</h2>

            {Object.keys(Store.editrow).map((key) => {
              if (key === "id") return null;

              // For SelectAttribute dropdown
              if (key === "SelectAttribute") {
                return (
                  <div key={key} className="mb-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Select Attribute
                    </label>
                    <select
                      className="border w-full p-1 rounded text-sm"
                      value={Store.editrow[key]}
                      onChange={(e) => handleInputChange(key, e.target.value)}
                    >
                      {Store.columns.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              // For Condition dropdown
              if (key === "Condition") {
                return (
                  <div key={key} className="mb-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Condition
                    </label>
                    <select
                      className="border w-full p-1 rounded text-sm"
                      value={Store.editrow[key]}
                      onChange={(e) => handleInputChange(key, e.target.value)}
                    >
                      {Store.condition.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              // For SelectValue dropdown
              if (key === "SelectValue") {
                return (
                  <div key={key} className="mb-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Select Value
                    </label>
                    <select
                      className="border w-full p-1 rounded text-sm"
                      value={Store.editrow[key]}
                      onChange={(e) => handleInputChange(key, e.target.value)}
                    >
                      {Array.isArray(Store.selectedArray) && Store.selectedArray.length > 0 ? (
  Store.selectedArray.map((col, idx) => (
    <option key={idx} value={col}>
      {col}
    </option>
  ))
) : (
  <option disabled>No data</option>
)}
                    </select>
                  </div>
                );
              }

              // Default text input for other fields
              // if(key != "ConditionSetId" || key != "RuleId")
              // {
              //   return (
              //   <div key={key} className="mb-3">
              //     <label className="block text-sm font-medium text-gray-700">
              //       {key}
              //     </label>
              //     <input
              //       className="border w-full p-1 rounded text-sm"
              //       value={Store.editrow[key]}
              //       onChange={(e) => handleInputChange(key, e.target.value)}
              //     />
              //   </div>
              // );
              // }
            })}

            <button
              onClick={() => setShowPopup(false)}
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

        {/* {showPopup && (
        
          <div style={{left : 300 }} className="bg-white p-6 rounded-lg shadow-lg w-96 absolute z-50 ">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Rule</h2>

            <label className="block text-gray-700 mb-1">Condition Set ID</label>
            <input
              type="text"
              name="ConditionSetId"
              value={formData.ConditionSetId}
              onChange={handleChange}
              className="w-full mb-3 p-2 border rounded"
            />

            <label className="block text-gray-700 mb-1">Rule ID</label>
            <input
              type="text"
              name="RuleId"
              value={formData.RuleId}
              onChange={handleChange}
              className="w-full mb-3 p-2 border rounded"
            />

            <label className="block text-gray-700 mb-1">Condition ID</label>
            <input
              type="text"
              name="ConditionId"
              value={formData.ConditionId}
              onChange={handleChange}
              className="w-full mb-3 p-2 border rounded"
            />

            <label className="block text-gray-700 mb-1">Select Attribute</label>
            <select
              name="SelectAttribute"
              value={formData.SelectAttribute}
              onChange={handleSelectChange}
              className="w-full mb-3 p-2 border rounded"
            >
              <option value="">-- Select Attribute --</option>
              {Store.columns.map((col, idx) => (
         <option
            key={idx}
            className="p-2 cursor-pointer hover:bg-gray-200"
           
          >
            {col}
          </option>
        ))}
              
      
            </select>

            <label className="block text-gray-700 mb-1">Condition</label>
            <input
              type="text"
              name="Condition"
              value={formData.Condition}
              onChange={handleChange}
              className="w-full mb-3 p-2 border rounded"
            />

            <label className="block text-gray-700 mb-1">Select Value</label>
            <select
              name="SelectValuee"
              value={formData.SelectValue}
              onChange={handleSelectChangeSelctValue}
              className="w-full mb-3 p-2 border rounded"
            >
              <option value="">-- Select Value--</option>
              {Array.isArray(Store.selectedArray) && Store.selectedArray.length > 0 ? (
  Store.selectedArray.map((col, idx) => (
    <option key={idx} value={col}>
      {col}
    </option>
  ))
) : (
  <option disabled>No data</option>
)}

      
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowPopup(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
       
      )} */}
      </div>
    </div>
  );
});

export default FlowCanvas;
