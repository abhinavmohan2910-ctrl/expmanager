import mongoose from "mongoose";

const splitSchema = new mongoose.Schema(
  {
    friendName: { type: String, trim: true, required: true },
    amount: { type: Number, min: 0, required: true },
    paid: { type: Boolean, default: false }
  },
  { _id: true }
);

const expenseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    amount: { type: Number, min: 0, required: true },
    category: {
      type: String,
      enum: ["Food", "Travel", "Shopping", "Rent", "Others"],
      required: true
    },
    description: { type: String, trim: true, default: "" },
    date: { type: Date, default: Date.now },
    splitWith: [splitSchema],
    isQuickAdd: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);
