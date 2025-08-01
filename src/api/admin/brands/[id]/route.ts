import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import brand, { BRAND_MODULE } from "../../../../modules/brand";
import { updateBrandWorkflow } from "../../../../workflows/create-brands";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const brandModuleService = req.scope.resolve(BRAND_MODULE);
  const { id } = req.params;
  console.log("im being reached with", id);
  const result = await brandModuleService.retrieveBrand(id);
  console.log("here is the result", result);
  res.json({ brand: result });
};
export const PUT = async (req: MedusaRequest, res: MedusaResponse) => {
  const { id } = req.params;
  const { result } = await updateBrandWorkflow(req.scope).run({
    input: { id, body: req.body as { name: string } },
  });
  console.log("am i here", { id, body: req.body as { name: string } });
  res.json({ brand: result });
};
