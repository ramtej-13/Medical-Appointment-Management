import ratingModel from "../models/ratingModel.js";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";

export const addRating = async (req, res) => {
  try {
    const { appointmentId, rating, review } = req.body;

    const userId = req.body.userId;  

    const appointment = await appointmentModel.findById(appointmentId);

    if (!appointment) {
      return res.json({
        success: false,
        message: "Appointment not found",
      });
    }

    if (appointment.userId.toString() !== userId) {
      return res.json({
        success: false,
        message: "Unauthorized action",
      });
    }

    if (!appointment.isCompleted || appointment.cancelled) {
      return res.json({
        success: false,
        message: "You can rate only after appointment is completed",
      });
    }

    const existingRating = await ratingModel.findOne({ appointmentId });

    if (existingRating) {
      return res.json({
        success: false,
        message: "You have already rated this appointment",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    const newRating = new ratingModel({
      userId,
      doctorId: appointment.docId,
      appointmentId,
      rating,
      review,
      createdAt: new Date(),
    });

    await newRating.save();
    await appointmentModel.findByIdAndUpdate(appointmentId, {
     isRated: true
    });
    // calculate average rating
    const result = await ratingModel.aggregate([
      { $match: { doctorId: appointment.docId } },
      { $group: { _id: null, avgRating: { $avg: "$rating" } } }
    ]);

    const avgRating = result[0]?.avgRating || 0;
    // update doctor model
    await doctorModel.findByIdAndUpdate(appointment.docId, {
      averageRating: avgRating.toFixed(1),
    });

    res.json({
      success: true,
      message: "Rating submitted successfully",
    });

  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};
export const getDoctorReviews = async (req, res) => {
  try {

    const { doctorId } = req.params;

    const reviews = await ratingModel
      .find({ doctorId })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      reviews
    });

  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message
    });
  }
};