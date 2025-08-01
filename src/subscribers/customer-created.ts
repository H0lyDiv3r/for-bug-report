import { SubscriberConfig } from "@medusajs/framework";
import { SubscriberArgs } from "@medusajs/medusa";

const handleCustomerEffect = async({ event: { data }, container }: SubscriberArgs<{ id: string }>) => {
  const logger = container.resolve('logger')
  logger.info('Customer created')

  await announceCreation(data.id)
}

export default handleCustomerEffect;

const announceCreation = async (id:string) => {
  console.log("customer created man",id)
}

export const config:SubscriberConfig = {
  event: 'try-again.created',
}
