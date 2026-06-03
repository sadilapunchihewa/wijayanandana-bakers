import Review from "../models/review.js";

const listReviews = async (req, res) => {
  try {
    const reviews = await Review.find({}).sort({ createdAt: -1 }).limit(12);

    return res.status(200).json({
      success: true,
      reviews,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createReview = async (req, res) => {
  try {
    const payload = normalizeReviewPayload(req.body);
    const review = await Review.create(payload);

    return res.status(201).json({
      success: true,
      message: "Review added",
      review,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

function normalizeReviewPayload(body) {
  const customerName = String(body.customerName || "").trim();
  const review = String(body.review || "").trim();
  const rating = Number(body.rating);

  if (!customerName) throw new Error("Customer name is required");
  if (!review) throw new Error("Review is required");
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }

  return {
    customerName,
    review,
    rating,
  };
}

export {
  listReviews,
  createReview,
};
