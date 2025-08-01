import {
  createStep,
  createWorkflow,
  StepResponse,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import SummaryModuleService from "../modules/summary/service";
import { SUMMARY_MODULE } from "../modules/summary";
import { Modules } from "@medusajs/framework/utils";

export const analyticsStep = createStep(
  "analytic-test",
  async ({}, { container }) => {
    // const orderService = container.resolve(Modules.ORDER);
    const orms = container.resolve(SUMMARY_MODULE)
    const res = await orms.getOrderCount()
    // const result = await orderService.listOrderLineItems({},{

    //   take:20
    // });

    // console.log(
    //   "wwwwwwwwwwwwwwwwwwwwwwwwwwaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    //   result,
    // );
    return new StepResponse(res, res);
  },
);

export const summaryWorkflow = createWorkflow("summary", () => {
  const res = analyticsStep();
  return new WorkflowResponse(res);
});
