import mongoose from "mongoose";

export const testConnection = async () => {
  try {
    const url = process.env.MONGODB_URL;
    await mongoose.connect(url);
    console.log("✅ Connecté à la base :", mongoose.connection.name);
  } catch (error) {
    console.error("❌ Erreur de la connexion :", error);
  }
};
