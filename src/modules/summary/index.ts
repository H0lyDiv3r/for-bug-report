import { Module } from "@medusajs/framework/utils";
import SummaryModuleService from "./service";

export const SUMMARY_MODULE = "summary"
export default Module(SUMMARY_MODULE,{
  service:SummaryModuleService
})
