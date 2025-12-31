import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./users.model.js";

const Booking = sequelize.define(
  "bookings",
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    customerName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    customerEmail: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { isEmail: true },
    },
    bookingDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      index: true,
    },
    bookingType: {
      type: DataTypes.ENUM("Full Day", "Half Day", "Custom"),
      allowNull: false,
    },
    bookingSlot: {
      type: DataTypes.ENUM("First Half", "Second Half"),
      allowNull: true,
    },
    bookingFromTime: {
      type: DataTypes.TIME,
      allowNull: true,
    },
    bookingToTime: {
      type: DataTypes.TIME,
      allowNull: true,
    },
    userId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
      index: true,
    },
  },
  {
    timestamps: true,
    indexes: [
      {
        fields: ["bookingDate"],
      },
      {
        fields: ["userId"],
      },
      {
        fields: ["bookingDate", "bookingType", "bookingSlot"],
      },
      {
        fields: ["bookingDate", "bookingFromTime", "bookingToTime"],
      },
    ],
  }
);

Booking.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasMany(Booking, { foreignKey: "userId", as: "bookings" });

export default Booking;
