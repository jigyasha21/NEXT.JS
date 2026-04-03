import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";

// GET → Read posts
export async function GET() {
  await connectDB();
  const posts = await Post.find();
  return Response.json(posts);
}

// POST → Insert new post
export async function POST(req) {
  await connectDB();

  const body = await req.json();
  const newPost = await Post.create(body);

  return Response.json(newPost);
}