import {
  AbstractPaymentProvider,
  MedusaError,
} from "@medusajs/framework/utils";
import {
  AuthorizePaymentInput,
  AuthorizePaymentOutput,
  CancelPaymentInput,
  CancelPaymentOutput,
  CapturePaymentInput,
  CapturePaymentOutput,
  RefundPaymentInput,
  RefundPaymentOutput,
  InitiatePaymentInput,
  InitiatePaymentOutput,
  DeletePaymentInput,
  DeletePaymentOutput,
  GetPaymentStatusInput,
  GetPaymentStatusOutput,
  RetrievePaymentInput,
  RetrievePaymentOutput,
  PaymentProviderOutput,
  UpdatePaymentInput,
  UpdatePaymentOutput,
  ProviderWebhookPayload,
  WebhookActionResult,
  CreateAccountHolderInput,
  IPaymentModuleService,
  ICartModuleService,
} from "@medusajs/framework/types";
import { Logger } from "@medusajs/medusa";

type Options = {
  apiKey: string;
};
export class ChapaPaymentService extends AbstractPaymentProvider<Options> {
  static identifier = "chapa";
  protected logger_: Logger;
  protected options_: Options;
  // assuming you're initializing a client
  protected readonly paymentModuleService_: IPaymentModuleService;
  protected readonly cartModuleService_: ICartModuleService;

  constructor(
    container: { logger: Logger },

    options: Options,
  ) {
    super(container, options);
    this.logger_ = container.logger;
    this.options_ = options;
    // TODO initialize your client
  }

  async authorizePayment(
    input: AuthorizePaymentInput,
  ): Promise<AuthorizePaymentOutput> {
    console.log("authorize happens here", input);
    const {data,context}=input
    return {
      status: "authorized",
      data:{
        amount:data?.amount ||""
      }
    };
  }

  async cancelPayment(input: CancelPaymentInput): Promise<CancelPaymentOutput> {
    console.log("cancel happens here", input);
    return { data: {} };
  }
  async refundPayment(input: RefundPaymentInput): Promise<RefundPaymentOutput> {
    console.log("refund happens here", input);
    return { data: {} };
  }

  async createAccountHolder({ context, data }: CreateAccountHolderInput) {
    const { account_holder, customer } = context;

    if (account_holder?.data?.id) {
      return { id: account_holder.data.id as string };
    }

    if (!customer) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,

        "Missing customer data.",
      );
    }

    // assuming you have a client that creates the account holder

    // const providerAccountHolder = await this.client.createAccountHolder({
    //   email: customer.email,

    //   ...data,
    // });

    console.log("this is where account holder is created");

    return {
      id: "holder id",
      data: "data",
    };
  }

  async initiatePayment(
    input: InitiatePaymentInput,
  ): Promise<InitiatePaymentOutput> {
    const { amount, currency_code, data, context } = input;
    const url = "https://api.chapa.co/v1/transaction/initialize";
    const customer = context?.customer;

    if (!customer) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Missing customer data.",
      );
    }
    if (!data) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Missing customer data.",
      );
    }
    const payload = {
      amount: `${amount}`,
      currency: "ETB",
      email: customer.email,
      first_name: customer.first_name,
      last_name: customer.last_name,
      phone_number: customer.phone,
      tx_ref: data.session_id,
      callback_url:
        "https://ready-snails-hope.loca.lt/hooks/payment/chapa_chapa",
      return_url: "http://localhost:8000/complete",
    };

    const headers = {
      Authorization: `Bearer ${this.options_.apiKey}`,
      "Content-Type": "application/json",
    };

    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (res.status !== 200) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,

        "Missing customer data.",
      );
    }
    const reader = (res.body as ReadableStream).getReader();
    let result = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      result += new TextDecoder().decode(value);
    }
    console.log(JSON.parse(result).data);

    if (!JSON.parse(result).data.checkout_url) {
      throw new Error("Missing checkout URL");
    }

    console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaa", input);
    return {
      id: (data?.session_id || "") as string,
      data: {
        amount,
        currency_code,
        checkout: JSON.parse(result).data.checkout_url,
      },
    };
  }

  async deletePayment(input: DeletePaymentInput): Promise<DeletePaymentOutput> {
    return {};
  }

  async getPaymentStatus(
    input: GetPaymentStatusInput,
  ): Promise<GetPaymentStatusOutput> {
    console.log("status retrieval happens here", input);
    return { status: "captured" };
  }

  async updatePayment(input: UpdatePaymentInput): Promise<UpdatePaymentOutput> {
    const { amount, currency_code, context } = input;
    console.log("update happens here", input);
    return updatePayment();
  }

  async retrievePayment(
    input: RetrievePaymentInput,
  ): Promise<RetrievePaymentOutput> {
    console.log("retrieval happens here", input);
    return await retrivePayment();
  }

  async getWebhookActionAndData(
    data: ProviderWebhookPayload["payload"],
  ): Promise<WebhookActionResult> {
    // const paymentSession = await this.paymentModuleService_.retrievePaymentSession(data.tx_ref, { relations: ["cart"] });
    switch (data.data.status) {
      case "success":
        return {
          action: "captured",
          data: {
            session_id: data.data.tx_ref as string,
            amount: data.data.amount as number,
          },
        };
      default:
        return {
          action: "not_supported",
        };
    }
  }

  async capturePayment(
    input: CapturePaymentInput,
  ): Promise<CapturePaymentOutput> {
    const externalId = input.data?.id;

    // const paymentData = await this.client.capturePayment(externalId);
    console.log("capture happens here", input);
    return {
      data: { status: "captured" },
    };
  }
}

const retrivePayment = async () => {
  return {} as PaymentProviderOutput;
};

const updatePayment = async () => {
  return {} as PaymentProviderOutput;
};
