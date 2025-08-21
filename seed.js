import mongoose from "mongoose";
import { faker } from "@faker-js/faker";
import Contact from "./models/Contact.js";

mongoose.connect("mongodb+srv://londhepatilsocial:Htcdesire%40820@contactscluster.8rtq0lt.mongodb.net/contactsdb?retryWrites=true&w=majority");

async function seedContacts() {
	await Contact.deleteMany(); // clear old data
	const contacts = Array.from({ length: 100 }, () => ({
		name: faker.person.fullName(),
		email: faker.internet.email(),
		phoneNumber: faker.phone.number(),
	}));
	await Contact.insertMany(contacts);
	console.log("✅ 100 contacts inserted");
	mongoose.connection.close();
}

seedContacts();
