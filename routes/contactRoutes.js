import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

// Get all contacts
router.get("/", async (req, res) => {
	const contacts = await Contact.find();
	res.json(contacts);
});

// Get single contact
router.get("/:id", async (req, res) => {
	try {
		const contact = await Contact.findById(req.params.id);
		if (!contact) return res.status(404).json({ message: "Not found" });
		res.json(contact);
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
});

// Create new contact
router.post("/", async (req, res) => {
	try {
		const newContact = new Contact(req.body);
		const saved = await newContact.save();
		res.status(201).json(saved);
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
});

// Update contact
router.put("/:id", async (req, res) => {
	try {
		const updated = await Contact.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
		});
		if (!updated) return res.status(404).json({ message: "Not found" });
		res.json(updated);
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
});

// Delete contact
router.delete("/:id", async (req, res) => {
	try {
		const deleted = await Contact.findByIdAndDelete(req.params.id);
		if (!deleted) return res.status(404).json({ message: "Not found" });
		res.json(deleted);
	} catch (err) {
		res.status(400).json({ error: err.message });
	}
});

export default router;
