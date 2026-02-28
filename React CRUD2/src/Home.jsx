import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [value, setValue] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    axios
      .get("http://localhost:9000/students")
      .then((res) => setValue(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleDelete = (id) => {
    axios
      .delete("http://localhost:9000/students/" + id)
      .then(() => {
        alert("Data removed");
        setValue(value.filter((item) => item.id !== id));
      })
      .catch((err) => console.log(err));
  };

  
  const filteredData = value.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.email.toLowerCase().includes(search.toLowerCase()) ||
    item.phone.includes(search)
  );

  
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <>
      <div className="min-h-screen bg-gray-100 py-10 px-4">

        <h1 className="text-center text-4xl font-bold text-indigo-600 mb-8">
          
        </h1>

        
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by name, email or phone..."
            className="w-full md:w-1/3 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />

        
        </div>

        
        <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-3xl p-6 overflow-hidden">

          <table className="w-full table-auto text-lg">
            <thead>
              <tr className="bg-indigo-50 border-b">
                <th className="py-3">ID</th>
                <th>Name</th>
                <th>image</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((d) => (
                  <tr key={d.id} className="border-b hover:bg-gray-100 transition">
                    <td className="text-center py-3">{d.id}</td>
                    <td className="text-center">{d.name}</td>
                    <td className="text-center">
                      <img
                        src={d.image}
                        alt={d.name}
                        className="w-16 h-16 object-cover m-5 mx-auto"
                      />
                    </td>

                    
                    <td className="text-center">{d.email}</td>
                    <td className="text-center">{d.phone}</td>
                  

                    <td className="flex justify-center gap-3 py-3">
                      <button
                        onClick={() => handleDelete(d.id)}
                        className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-700"
                      >
                        Delete
                      </button>

                      <Link
                        to={`/update/${d.id}`}
                        className="bg-yellow-500 text-white px-4 py-1 rounded-lg hover:bg-yellow-700"
                      >
                        Update
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-6 text-gray-500">
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="px-4 py-2 rounded-lg bg-gray-300 disabled:opacity-50 hover:bg-gray-400"
          >
            Previous
          </button>

          <span className="font-semibold">
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="px-4 py-2 rounded-lg bg-gray-300 disabled:opacity-50 hover:bg-gray-400"
          >
            Next
          </button>
        </div>

      </div>
    </>
  );
};

export default Home;
