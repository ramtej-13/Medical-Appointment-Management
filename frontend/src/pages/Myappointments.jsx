import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import qrImage from "../assets/demo_payment_qr.png";


const Myappointments = () => {
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [showQR, setShowQR] = useState(false)
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState("")
  const [showRating, setShowRating] = useState(false)
  const { backendUrl, getDoctorsData, token } = useContext(AppContext);

  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();
  const months = [
    " ",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("_");
    return (
      dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
    );
  };

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers: { token },
      });
      console.log(data.appointments);

      if (data.success) {
        setAppointments(data.appointments.reverse());
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const cancelAppoinment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/cancel-appointment",
        { appointmentId },
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message);
        getUserAppointments();
        getDoctorsData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };
  const submitRating = async () => {
    try {
      

      const res = await axios.post(
        backendUrl + "/api/rating/add",
        {
          appointmentId: selectedAppointment,
          rating: rating,
          review: review,
        },
        {
          headers: { token },
        }
      );

      toast.success(res.data.message);
      if(res.data.success){
        setShowRating(false)
        setRating(0);
        setReview("");
      }

    } catch (error) {
      console.log(error);
    }
  };
  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Appointment Payment",
      Description: "Appointment Payment",
      order_id: order.id,
      recipt: order.recipt,
      handler: async (response) => {
        console.log(response);
        try {
          const { data } = await axios.post(
            backendUrl + "/api/user/verify-razorpay",
            response,
            { headers: { token } }
          );
          if (data.success) {
            getUserAppointments();
            navigate("/my-appointments");
          }
        } catch (error) {
          console.log(error);
          toast.error(error.message);
        }
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const appointmentRazorpay = async (appointmentId) => {
    // Demo mode: simply show the QR popup instead of calling Razorpay
    setSelectedAppointment(appointmentId);
    setShowQR(true);
  };

  useEffect(() => {
    if (token) {
      getUserAppointments();
    }
  }, [token]);

  return (
    <div>
      <p className="font-medium pb-3 mt-12 text-zinc-700 border-b">
        My Appointments
      </p>
      <div>
        {appointments.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-[1fr_2fr] gsp-4 sm:flex sm:gap-6 py-2 border-b"
          >
            <div>
              <img
                src={item.docData.image}
                alt="doc_img"
                className="w-32 bg-indigo-50"
              />
            </div>
            <div className="flex-1 text-sm text-zinc-600">
              <p className="text-neutral-800 font-semibold">
                {item.docData.name}
              </p>
              <p>{item.docData.speciality}</p>
              <p className="text-zinc-700 font-medium mt-1">Address :</p>
              <p className="text-xs">{item.docData.address.line1}</p>
              <p className="text-xs">{item.docData.address.line2}</p>
              <p className="text-sm mt-1">
                <span className="text-sm font-medium text-neutral-700">
                  Date & Time :{" "}
                </span>
                {slotDateFormat(item.slotDate)} | {item.slotTime}
              </p>
            </div>
            <div></div>
            <div className="flex flex-col gap-2 justify-end">
              {!item.cancelled && item.payment && !item.isCompleted && (
                <button className="sm:min-w-48 py-2 border rounded text-stone-500 bg-indigo-50 hover:bg-primary hover:text-white transition-all duration-300 ">
                  Paid
                </button>
              )}
              {!item.cancelled && !item.payment && !item.isCompleted && (
                <button
                  onClick={() => appointmentRazorpay(item._id)}
                  className="text-sm  text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300 "
                >
                  Pay Online
                </button>
              )}
              {!item.cancelled && !item.isCompleted && (
                <button
                  className="text-sm  text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300 "
                  onClick={() => cancelAppoinment(item._id)}
                >
                  Cancel Appointment
                </button>
              )}
              {item.cancelled && !item.isCompleted && (
                <button className="text-red-500 border border-red-500 sm:min-w-48 py-2 rounded">
                  Appointment cancelled
                </button>
              )}
              {item.isCompleted && !item.isRated && (
                <>
                  <button className="sm:min-w-48 py-2 border text-green-500 border-green-500 rounded">
                    Completed
                  </button>

                  <button
                    onClick={() => {setSelectedAppointment(item._id);
                      setShowRating(true);
                    }}
                    className="sm:min-w-48 py-2 border rounded bg-yellow-500 text-white hover:bg-yellow-600 transition-all duration-300"
                  >
                    Rate Doctor
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
        {showRating && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">

            <div className="bg-white p-6 rounded-lg w-96">

              <h2 className="text-lg font-semibold mb-3">Rate Doctor</h2>

              {/* Stars */}
              <div className="flex gap-2 text-2xl cursor-pointer mb-3">
                {[1,2,3,4,5].map((star)=>(
                  <span
                    key={star}
                    onClick={()=>setRating(star)}
                    className={star <= rating ? "text-yellow-400" : "text-gray-400"}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Review */}
              <textarea
                placeholder="Write your review"
                className="w-full border p-2 rounded mb-3"
                value={review}
                onChange={(e)=>setReview(e.target.value)}
              />

              <div className="flex justify-end gap-2">

                <button
                  onClick={()=>setShowRating(false)}
                  className="px-3 py-1 border rounded"
                >
                  Cancel
                </button>

                <button
                  onClick={submitRating}
                  className="px-3 py-1 bg-yellow-500 text-white rounded"
                >
                  Submit
                </button>

              </div>

            </div>

          </div>
        )}

        {showQR && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
            <div className="bg-white p-6 rounded-lg w-80 flex flex-col items-center">
              <h2 className="text-lg font-semibold mb-3">Scan to Pay</h2>
              <img src={qrImage} alt="Payment QR" className="w-48 h-48 mb-4 border border-gray-200 rounded" />
              <p className="text-sm text-gray-500 mb-4 text-center">Simulated Demo Payment. (Integration pending Live Keys)</p>
              <div className="flex justify-center gap-2 w-full">
                <button
                  onClick={() => setShowQR(false)}
                  className="px-4 py-2 border rounded w-full hover:bg-gray-50 transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Myappointments;
