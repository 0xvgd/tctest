export interface DeliveryRule {
  threshold: number
  charge: number
}

export interface DeliveryStrategy {
  // returns delivery charge based on subtotal after discounts
  calculate(total: number): number
}

/**
 * Delivery strategy based on order total thresholds
 */
export class ThresholdDeliveryStrategy implements DeliveryStrategy {
  private rules: DeliveryRule[]

  constructor(rules: DeliveryRule[]) {
    this.rules = rules.sort((a, b) => a.threshold - b.threshold)
  }

  calculate(total: number): number {
    for (const rule of this.rules) {
      if (total < rule.threshold) {
        return rule.charge
      }
    }

    return 0
  }
}