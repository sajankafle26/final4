const { default: dbConnect } = require("@/lib/mongodb");
const { default: User } = require("@/models/User");
import { NextResponse } from "next/server";
 

// GET all users
export async function GET() {
  await dbConnect();
  const users = await User.find({});
  return NextResponse.json({ users });
}

// POST create user
export async function POST( Request) {
  const { name, email } = await Request.json();
  await dbConnect();
  const newUser = new User({ name, email });
  await newUser.save();
  return NextResponse.json({ newUser }, { status: 201 });
}
