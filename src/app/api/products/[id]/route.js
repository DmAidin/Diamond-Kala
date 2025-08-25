import { connectToDB } from "../../../../utils/database";
import Product from "../../../../models/product";

export async function DELETE(req, { params }) {
  const id = params.id;

  try {
    await connectToDB();
    await Product.findByIdAndDelete(id);
    return new Response("Deleted successfully", { status: 200 });
  } catch (error) {
    return new Response("Failed to delete product", { status: 500 });
  }
}
