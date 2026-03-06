export interface BillingPlan {
  planId?: string;
  name: string;
  number: number;
  price: string;
  period: string;
  current?: boolean;
  popular?: boolean;
  features: any[];
}
export interface UsagePlan {
  name?: string,
  key?: string, // 👈 Tambahkan key untuk featureGroupKey
  used?: number,
  limit?: number | string,
  percentage?: number,
}
export interface BillingUsage {
  namePlan?: string,
  name?: string,
}

export interface billingInfo {
  username_cc?: string
  number_cc?: number | string;
}