import dbConnect from "@/lib/db";
import Category from "@/models/Category";

export async function GET() {
  await dbConnect();
  const categories = await Category.find().sort({ order: -1 });
  return Response.json(categories);
}

export async function POST(req) {
  await dbConnect();
  const body = await req.json();

  const category = await Category.create(body);

  return Response.json(category);
}

export async function PUT(req) {
  await dbConnect();
  const body = await req.json();

  const category = await Category.findByIdAndUpdate(
    body._id,
    body,
    { new: true }
  );

  return Response.json(category);
}