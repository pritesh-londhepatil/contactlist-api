// app.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// Import routes
import contactRoutes from "./routes/contactRoutes.js";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/contacts", contactRoutes);

// MongoDB Atlas connection
mongoose
	.connect("mongodb+srv://londhepatilsocial:Htcdesire%40820@contactscluster.8rtq0lt.mongodb.net/contactsdb?retryWrites=true&w=majority")
	.then(() => {
		console.log("✅ MongoDB connected");
		app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
	})
	.catch((err) => console.error("❌ DB connection error:", err));
