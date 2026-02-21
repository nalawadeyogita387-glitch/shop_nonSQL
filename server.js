require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* Connect MongoDB */
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log("❌ DB Error:", err));

/* Create Schema */
const shopSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    size: String
});

/* Create Collection (shop) */
const Shop = mongoose.model("shop", shopSchema);

/* GET all dresses */
app.get("/dresses", async (req, res) => {
    const dresses = await Shop.find();
    res.json(dresses);
});

/* ADD dress */
app.post("/dresses", async (req, res) => {
    const newDress = new Shop(req.body);
    await newDress.save();
    res.json("Dress Added Successfully");
});

/* DELETE dress */
app.delete("/dresses/:id", async (req, res) => {
    await Shop.findByIdAndDelete(req.params.id);
    res.json("Dress Deleted");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});