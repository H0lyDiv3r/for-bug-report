import { ModuleProvider, Modules } from "@medusajs/framework/utils";
import { ChapaPaymentService } from "./service";


export default ModuleProvider(Modules.PAYMENT,{
  services: [ChapaPaymentService]
})
