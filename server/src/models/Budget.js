import mongoose from "mongoose";

const budgetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    month: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      min: 0,
      required: true
    },
    openingBalance: {
      type: Number,
      min: 0,
      default: 0
    }
  },
  { timestamps: true }
);

budgetSchema.index({ user: 1, month: 1 }, { unique: true });

export default mongoose.model("Budget", budgetSchema);
