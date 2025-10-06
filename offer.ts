import type { Product } from "./basket.ts"

export interface Offer {
  // returns discount amount
  apply(items: Product[]): number
}

/**
 * Buy one get second half price offer for a specific product code
 */
export class BuyOneGetSecondHalfPrice implements Offer {
  private productCode: string

  constructor(productCode: string) {
    this.productCode = productCode
  }

  apply(items: Product[]): number {
    const matched = items.filter((p) => p.code === this.productCode)
    const count = matched.length

    if (count < 2) {
      return 0
    }

    return Math.floor(count / 2) * (matched[0].price / 2) * -1
  }
}