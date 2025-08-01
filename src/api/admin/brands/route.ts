import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import {
  createBrandWorkflow,
  tryAgainWorkflow,
  updateBrandWorkflow,
} from "../../../workflows/create-brands";
import { z } from "zod";
import { PostAdminCreateBrand } from "./validators";

type PostAdminCreateBrandType = z.infer<typeof PostAdminCreateBrand>;

export const POST = async (
  req: MedusaRequest<PostAdminCreateBrandType>,
  res: MedusaResponse,
) => {
  const { result } = await createBrandWorkflow(req.scope).run({
    input: req.validatedBody,
  });
  res.json({ brand: result });
};

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  // const { name } = req.query;
  // if(!name){
  //   return res.status(400).json({ message: "Name is required" });
  // }
  // const { result } = await tryAgainWorkflow(req.scope).run({
  //   input: { name: name as string },
  // });
  // res.json({ brand: result });
  const query = req.scope.resolve("query");
  const { data: brands, metadata: { count, take, skip } = {} } =
    await query.graph({ entity: "brand", ...req.queryConfig });

  console.log(brands);
  return res.json({ brands, count, limit: take, offset: skip });
};

// export const PUT = async (req: MedusaRequest, res: MedusaResponse) => {
//   console.log(req.body)
//   // const { result } = await updateBrandWorkflow(req.scope).run({
//   //   input: req.validatedBody as { name: string,id: string },
//   // });
//   // res.json({ brand: result });
// };
