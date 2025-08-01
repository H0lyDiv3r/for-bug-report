import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { EntityManager } from "@mikro-orm/core";
import { SUMMARY_MODULE } from "../../../modules/summary";
import SummaryModuleService from "../../../modules/summary/service";
import { sdk } from "../../../admin/lib/sdk";
import { summaryWorkflow } from "../../../workflows/analytics";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const summaryService = req.scope.resolve<SummaryModuleService>(SUMMARY_MODULE)

  await summaryService.getOrderCount()
  res.json({ data: "" });
};
