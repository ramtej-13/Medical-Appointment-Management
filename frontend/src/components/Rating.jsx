import React, { useState } from "react";
import axios from "axios";

const Rating = ({ appointmentId, docId }) => {

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  const submitRating = async () => {

    try {

      const { data } = await axios.post("/api/rating/add", {
        appointmentId,
        rating,
        review
      });

      if (data.success) {
        alert("Rating submitted");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.log(error);
    }

  };

  return (
    <div className="mt-2">

      {/* Stars */}
      <div className="flex gap-2 text-xl cursor-pointer">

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

      {/* Review box */}
      <textarea
        placeholder="Write review"
        className="border p-2 mt-2 w-full"
        value={review}
        onChange={(e)=>setReview(e.target.value)}
      />

      <button
        onClick={submitRating}
        className="bg-blue-500 text-white px-4 py-1 mt-2 rounded"
      >
        Submit
      </button>

    </div>
  );
};

export default Rating;