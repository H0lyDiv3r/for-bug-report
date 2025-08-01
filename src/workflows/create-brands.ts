import {
  createStep,
  createWorkflow,
  StepResponse,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import BrandsModuleService from "../modules/brand/service";
import { BRAND_MODULE } from "../modules/brand";
import { emitEventStep } from "@medusajs/medusa/core-flows";

export type CreateBrandStepInput = {
  name: string;
};

export const createBrandStep = createStep(
  "create-brand-step",
  async (input: CreateBrandStepInput, { container }) => {
    const brandsModuleService: BrandsModuleService =
      container.resolve(BRAND_MODULE);
    // brandsModuleService.
    const brand = await brandsModuleService.createBrands(input);
    return new StepResponse(brand, brand.id);
  },
  async (id: string, { container }) => {
    const brandsModuleService: BrandsModuleService =
      container.resolve(BRAND_MODULE);
    await brandsModuleService.deleteBrands(id);
  },
);

export const tryAgainStep = createStep(
  "try-again-step",
  async (input: { name: string }, { container }) => {
    console.log("im runing again", input);
    const brandsModuleService: BrandsModuleService =
      container.resolve(BRAND_MODULE);
    const brand = await brandsModuleService.tryAgain(input);
    return new StepResponse(brand, brand);
  },
);

export const updateBrandStep = createStep(
  "update-brand-step",
  async (input: {id:string, name:string}, { container }) => {
    const brandsModuleService: BrandsModuleService =
      container.resolve(BRAND_MODULE);
    const brand = await brandsModuleService.updateBrands({id: input.id, name: input.name});
    return new StepResponse(brand, brand);
  },
);

type CreateWorkflowInput = {
  name: string;
};

export const createBrandWorkflow = createWorkflow(
  "create-brand",
  (input: CreateWorkflowInput) => {
    const brand = createBrandStep(input);
    emitEventStep({
      eventName: "brand.created",
      data: {
        id: input,
      },
    });
    return new WorkflowResponse(brand);
  },
);

export const tryAgainWorkflow = createWorkflow(
  "try-again",
  (input: { name: string }) => {
    emitEventStep({
      eventName: "try-again.created",
      data: input,
    });
    const brand = tryAgainStep(input);
    return new WorkflowResponse(brand);
  },
);

export const updateBrandWorkflow = createWorkflow("update-brand", (input:{id:string, body:{name:string}}) => {
  const brand = updateBrandStep({id:input.id,name:input.body.name});
  return new WorkflowResponse(brand);
});
