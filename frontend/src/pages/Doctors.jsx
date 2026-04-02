import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const navigate = useNavigate();
  const { speciality } = useParams();
  const { doctors } = useContext(AppContext);
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [reviews, setReviews] = useState([]);

  const applyFiter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };
  const getDoctorReviews = async () => {
    try {

      const { data } = await axios.get(
        backendUrl + "/api/rating/doctor/" + docId
      );

      if (data.success) {
        setReviews(data.reviews);
      }

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDoctorReviews();
    applyFiter();
  }, [doctors, speciality]);

  return (
    <div>
      <p className="text-gray-600 ">Browse through the doctors specialist.</p>
      <div className="flex flex-col gap-5 mt-5 sm:flex-row items-start">
        <button
          className={`sm:hidden border rounded text-sm transition-all px-3 py-1 ${
            showFilter ? "bg-primary text-white" : ""
          } `}
          onClick={() => setShowFilter((prev) => !prev)}
        >
          Filters
        </button>
        <div
          className={`flex flex-col gap-4 text-gray-600 text-sm ${
            showFilter ? "flex" : "hidden sm:flex"
          } `}
        >
          <p
            onClick={() =>
              speciality === "General physician"
                ? navigate("/doctors")
                : navigate("/doctors/General physician")
            }
            className={`w-[94vw] sm:w-auto py-1.5 pr-16 border border-gray-300 rounded px-5 transition-all cursor-pointer ${
              speciality === "General physician"
                ? "bg-indigo-100 text-black"
                : ""
            } `}
          >
            General Physician{" "}
          </p>
          <p
            onClick={() =>
              speciality === "Gynecologist"
                ? navigate("/doctors")
                : navigate("/doctors/Gynecologist")
            }
            className={`w-[94vw] sm:w-auto py-1.5 pr-16 border border-gray-300 rounded px-5 transition-all cursor-pointer ${
              speciality === "Gynecologist" ? "bg-indigo-100 text-black" : ""
            } `}
          >
            Gynecologist
          </p>
          <p
            onClick={() =>
              speciality === "Dermatologist"
                ? navigate("/doctors")
                : navigate("/doctors/Dermatologist")
            }
            className={`w-[94vw] sm:w-auto py-1.5 pr-16 border border-gray-300 rounded px-5 transition-all cursor-pointer ${
              speciality === "Dermatologist" ? "bg-indigo-100 text-black" : ""
            } `}
          >
            Dermatologist
          </p>
          <p
            onClick={() =>
              speciality === "Pediatricians"
                ? navigate("/doctors")
                : navigate("/doctors/Pediatricians") 
            }
            className={`w-[94vw] sm:w-auto py-1.5 pr-16 border border-gray-300 rounded px-5 transition-all cursor-pointer ${
              speciality === "Pediatricians" ? "bg-indigo-100 text-black" : ""
            } `}
          >
            Pediatricians
          </p>
          <p
            onClick={() =>
              speciality === "Neurologist"
                ? navigate("/doctors")
                : navigate("/doctors/Neurologist")
            }
            className={`w-[94vw] sm:w-auto py-1.5 pr-16 border border-gray-300 rounded px-5 transition-all cursor-pointer ${
              speciality === "Neurologist" ? "bg-indigo-100 text-black" : ""
            } `}
          >
            Neurologist
          </p>
        </div>
        <div className="w-full grid grid-cols-auto gap-4 gap-y-6">
          {filterDoc.map((item, index) => (
            <div
              onClick={() => navigate(`/appointment/${item._id}`)}
              key={index}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
            >
              <img className="bg-blue-50" src={item.image} alt="doc_img" />
              <div className="p-4">
                {item.available ? (
                  <div className="flex items-center gap-2 text-sm text-center text-green-500">
                    <p className="w-2 h-2 bg-green-200 rounded-full"></p>
                    <p>Available </p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-center text-gray-500">
                    <p className="w-2 h-2 bg-gray-200 rounded-full"></p>
                    <p>Not Available </p>
                  </div>
                )}
                <p className="text-gray-900 tetx-lg font-medium">{item.name}</p>
                <p className="text-gray-600 text-sm">{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
