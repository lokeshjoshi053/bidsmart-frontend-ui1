import swapApi from "@/utils/swapApi";

interface SwapLoginRequest {
  email: string;
  password: string;
}

interface SwapRegister {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  individual: {
    residential_country_code: string;
    residential_address_line_one: string;
    residential_address_line_two: string;
    residential_city: string;
    residential_state: string;
    residential_postal_code: string;
    id_type: string;
    id_number: string;
    id_country_code: string;
    dob: string;
  };
}

export const swapRegister = (req: SwapRegister) => {
  return swapApi.post("/register", { ...req });
};

interface SwapLoginResponse {
  data: {
    access_token: string;
    user_id: number;
  };
}

export const swapLogin = (
  req: SwapLoginRequest
): Promise<SwapLoginResponse> => {
  return swapApi.post("/login", { ...req });
};

interface AddPayeeReq {
  userId: string;
  name: string;
  routing_number: string;
  account_number: string;
  debit_card: {
    number: string;
    expiration_month: string;
    expiration_year: string;
    cvv: string;
  };
}

export const addPayee = (req: AddPayeeReq) => {
  return swapApi.post(`/users/${req.userId}/payees`, { ...req });
};

interface Payee {
  card_number: string;
  name: string;
  type: string;
  uuid: string;
  id: number;
}

export const getUserPayee = async (): Promise<Payee[]> => {
  try {
    const response = await swapApi.get(`/users/payees`);

    return Array.isArray(response?.data) ? response?.data : [];
  } catch {
    return [];
  }
};

interface CreateOffRampTransactionReq {
  payee_id: number;
  memo: string;
  tx_hash: string;
  chain_id: number; // 8453 for Base
  to_address: string;
  from_address: string;
  currency: string;
  amount: string;
}

export const createOffRampTransaction = (
  userId: string,
  req: CreateOffRampTransactionReq
) => {
  return swapApi.post(`/users/${userId}/offramp-transaction`, { ...req });
};

interface Transactions {
  created_at: string;
  id: string;
  status: string;
  tx_type: string;
  transaction_details: {
    amount: number;
    chain_id: number;
    currency: string;
    tx_hash: string;
  };
}

export const getOffRampTransaction = async (): Promise<Transactions[]> => {
  try {
    const response = await swapApi.get(`/users/transactions`);

    return Array.isArray(response?.data) ? response?.data : [];
  } catch {
    return [];
  }
};

export const resetPasswordEmail = (email: string) => {
  return swapApi.post("/reset-password", {
    email,
  });
};

export const setFees = (user_id: number): Promise<SwapLoginResponse> => {
  return swapApi.post("/fees", { user_id, fee_percentage: 6 });
};
