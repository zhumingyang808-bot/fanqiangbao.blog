import { BRANDS, type PlanItem } from './brands';

export interface FlattenedPlan extends PlanItem {
  rank: number;
  brandSlug: string;
  registerUrl: string;
  coupon: string | null;
  pricePerGb: number | null;
}

export const ALL_PLANS: FlattenedPlan[] = BRANDS.flatMap((brand) => {
  const plans = [...brand.monthlyPlans, ...brand.yearlyPlans, ...brand.oneTimePlans];
  return plans.map((plan) => {
    let pricePerGb: number | null = null;
    if (plan.trafficGb && plan.trafficGb > 0) {
      if (plan.cycle === 'yearly') {
        pricePerGb = Number((plan.price / (plan.trafficGb * 12)).toFixed(3));
      } else {
        pricePerGb = Number((plan.price / plan.trafficGb).toFixed(3));
      }
    }
    return {
      ...plan,
      rank: brand.rank,
      brandSlug: brand.slug,
      registerUrl: brand.registerUrl,
      coupon: brand.coupon,
      pricePerGb,
    };
  });
});

export const MONTHLY_PLANS = ALL_PLANS.filter((p) => p.cycle === 'monthly');
export const YEARLY_PLANS = ALL_PLANS.filter((p) => p.cycle === 'yearly');
export const ONETIME_PLANS = ALL_PLANS.filter((p) => p.cycle === 'onetime');
