import {
  InjectManager,
  InjectTransactionManager,
  MedusaContext,
  MedusaService,
} from "@medusajs/framework/utils";
import { Brand } from "./models/brand";
import { EntityManager } from "@mikro-orm/knex";
import { Context, DAL, InferTypeOf } from "@medusajs/framework/types";

type Brand = InferTypeOf<typeof Brand>;
type InjectedDependencies = {
  brandRepository: DAL.RepositoryService<Brand>;
};
class BrandsModuleService extends MedusaService({ Brand }) {
  protected brandRepository_: DAL.RepositoryService<Brand>;

  constructor({ brandRepository }: InjectedDependencies) {
    super(...arguments);
    this.brandRepository_ = brandRepository;
  }

  @InjectTransactionManager()
  protected async updateBrand_(
    @MedusaContext() sharedContext?: Context<EntityManager>,
  ) {
    const transactionManager = sharedContext?.transactionManager;
    await transactionManager?.nativeUpdate(
      Brand,
      { id: "01JZPT552DJ2GC976FTM4NDHK4" },
      { name: "lala" },
    );

    const updated = await transactionManager?.findOne(Brand, {
      id: "01JZPT552DJ2GC976FTM4NDHK4",
    });
    return updated;
  }


  @InjectManager()
  async updateBrandCustom(@MedusaContext() sharedContext?: Context<EntityManager>){
    return await this.updateBrand_(sharedContext);
  }

  trySth() {
    console.log("trying sth");
  }

  @InjectManager()
  async tryAgain(
    input: { name: string },
    @MedusaContext() sharedContext?: Context<EntityManager>,
  ) {
    return await sharedContext?.manager?.findOne(Brand, { name: input.name });
  }
}

export default BrandsModuleService;
