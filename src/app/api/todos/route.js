import { connectDB } from "@/lib/mongodb";
import Todo from "@/models/Todo";

// CREATE & READ ALL
export async function GET() {
  await connectDB();
  const todos = await Todo.find().sort({ createdAt: -1 });
  return Response.json(todos);
}

export async function POST(req) {
  await connectDB();
  const { title } = await req.json();

  const slug = title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

  const todo = await Todo.create({ title, slug });
  return Response.json(todo);
}

// UPDATE
export async function PUT(req) {
  await connectDB();
  const { id, title } = await req.json();

  const slug = title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

  const updated = await Todo.findByIdAndUpdate(
    id,
    { title, slug },
    { new: true }
  );

  return Response.json(updated);
}

// DELETE
export async function DELETE(req) {
  await connectDB();
  const { id } = await req.json();

  await Todo.findByIdAndDelete(id);
  return Response.json({ success: true });
}
