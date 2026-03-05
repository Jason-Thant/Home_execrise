import dbConnect from "@/lib/db";
import Product from "@/models/Product";

export async function GET(req, { params }) {
  await dbConnect();

  const product = await Product.findById(params.id).populate("category");

  return Response.json(product);
}

export async function DELETE(req, { params }) {
  await dbConnect();

  await Product.findByIdAndDelete(params.id);

  return Response.json({ success: true });
}