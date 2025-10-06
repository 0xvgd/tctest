import type { DeliveryStrategy } from "./delivery.ts"
import type { Offer } from "./offer.ts"

export type Product = {
  code: string
  name: string
  price: number
}

/**
 * Shopping Basket
 */
export class Basket {
  private products: Map<string, Product>
  private deliveryStrategy: DeliveryStrategy
  private offers: Offer[]
  private items: Product[]

  constructor(
    products: Product[],
    deliveryStrategy: DeliveryStrategy,
    offers: Offer[]
  ) {
    this.products = new Map(products.map((p) => [p.code, p]))
    this.deliveryStrategy = deliveryStrategy
    this.offers = offers
    this.items = []
  }

  add(productCode: string): void {
    const product = this.products.get(productCode)

    if (!product) {
      throw new Error(`Unknown product code: ${productCode}`)
    }

    this.items.push(product)
  }

  total(): number {
    const price = this.items.reduce((sum, p) => sum + p.price, 0)
    const offerEffect = this.offers.reduce(
      (acc, offer) => acc + offer.apply(this.items),
      0
    )

    const afterOfferEffect = price + offerEffect
    const delivery = this.deliveryStrategy.calculate(afterOfferEffect)

    return Number((afterOfferEffect + delivery).toFixed(2))
  }
}
