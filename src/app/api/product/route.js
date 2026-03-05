import dbConnect from "@/lib/db";
import Product from "@/models/Product";

export async function GET() {
  await dbConnect();

  const products = await Product.find().populate("category");

  return Response.json(products);
}

export async function POST(req) {
  await dbConnect();

  const body = await req.json();

  const product = await Product.create(body);

  return Response.json(product);
}

export async function PUT(req) {
  await dbConnect();

  const body = await req.json();

  const product = await Product.findByIdAndUpdate(
    body._id,
    body,
    { new: true }
  );

  return Response.json(product);
}