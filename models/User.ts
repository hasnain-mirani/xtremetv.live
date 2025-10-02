import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    email: { type: String, index: true, unique: true, sparse: true },
    name: String,

    stripeCustomerId: { type: String, index: true },
    stripeSubscriptionId: { type: String, index: true },
    priceId: String,

    status: { type: String, enum: ["trialing", "active", "past_due", "canceled", "incomplete", "incomplete_expired", "unpaid", "paused"], default: "incomplete" },

    trialEnd: Date,
    currentPeriodEnd: Date,
  },
  { timestamps: true }
);

export type IUser = typeof models.User extends infer M
  ? M extends { new (...args: any[]): any } ? InstanceType<M> : any
  : any;

export default models.User || model("User", UserSchema);
