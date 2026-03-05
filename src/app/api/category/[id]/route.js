import dbConnect from "@/lib/db";
import Category from "@/models/Category";

export async function GET(req, { params }) {
  await dbConnect();
  const category = await Category.findById(params.id);
  return Response.json(category);
}

export async function DELETE(req, { params }) {
  await dbConnect();
  await Category.findByIdAndDelete(params.id);

  return Response.json({ success: true });
}