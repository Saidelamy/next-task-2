import { userModel } from "@/app/_lib/models/user";
import { dbConnection } from "@/app/_lib/dbconnection";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

dbConnection();

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    const findUser = await userModel.findOne({ email });
    if (!findUser) {
      return new Response(
        JSON.stringify({ message: "Invalid Email or Password!" }),
        { status: 400 }
      );
    }

    const validPassword = await bcrypt.compare(password, findUser.password);
    if (!validPassword) {
      return new Response(
        JSON.stringify({ message: "Invalid Email or Password!" }),
        { status: 400 }
      );
    }

    const token = jwt.sign({ userId: findUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    return new Response(
      JSON.stringify({ message: "User Logged in successfully", token }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return new Response(JSON.stringify({ message: "Error Logged In!" }), {
      status: 500,
    });
  }
}
