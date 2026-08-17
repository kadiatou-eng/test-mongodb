import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { testConnection } from "./db.js";
import { Router } from "express";
import User from "./models/user.js";
import { 
  createUser, 
  deleteUser, 
  getUsers, 
  updateUser 
} from "./controllers/user.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const router = Router()

app.use(cors());
app.use(express.json());
app.use("/api", router)

testConnection();

router.get("/users", getUsers);

router.post("/create-user", createUser);

router.put("/update-user/:id", updateUser);

router.delete("/delete-user/:id", deleteUser)

app.listen(port, () => {
  console.log("App is running on port :", port);
});
