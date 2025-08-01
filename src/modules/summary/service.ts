import {
  InjectManager,
  MedusaContext,
  MedusaService,
} from "@medusajs/framework/utils";
import { Context, DAL, InternalModuleDeclaration } from "@medusajs/framework/types";
import { EntityManager } from "@mikro-orm/knex";

type InjectedDependencies = {
  baseRepository: DAL.RepositoryService;
};

class SummaryModuleService {
  protected baseRepository_: DAL.RepositoryService;
  constructor(
    { baseRepository }: InjectedDependencies,
    protected readonly moduleDeclaration: InternalModuleDeclaration,
  ) {
    this.baseRepository_ = baseRepository;
  }

  @InjectManager()
  async getOrderCount(@MedusaContext() sharedContext?: Context<EntityManager>) {
    const results = await sharedContext?.manager?.count("order");
    console.log("right here buddy", results);
  }
  async getAll() {
    // const res = await sdk.admin.order.list()
    // const { payments } = await sdk.admin.payment.list({
    //   fields: "id,payment_collection",
    // });
    // console.log(res)
    // return payments;
    return "";
  }
}

export default SummaryModuleService;
