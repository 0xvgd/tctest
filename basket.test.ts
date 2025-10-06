import { it, describe, beforeEach } from "node:test"
import assert from "node:assert"
import { Basket } from "./basket.ts"
import type { Product } from "./basket.ts"
import { ThresholdDeliveryStrategy } from "./delivery.ts"
import type { Offer } from "./offer.ts"
import { BuyOneGetSecondHalfPrice } from "./offer.ts"

const catalogue: Product[] = [
  { code: "R01", name: "Red Widget", price: 32.95 },
  { code: "G01", name: "Green Widget", price: 24.95 },
  { code: "B01", name: "Blue Widget", price: 7.95 },
]

const deliveryStrategy = new ThresholdDeliveryStrategy([
  { threshold: 50, charge: 4.95 },
  { threshold: 90, charge: 2.95 },
  { threshold: Infinity, charge: 0 },
])

const offers: Offer[] = [new BuyOneGetSecondHalfPrice("R01")]

describe('tests', () => {
  let basket: Basket

  beforeEach(() => {
    basket = new Basket(catalogue, deliveryStrategy, offers)
  })

  it('Error for unknown code', () => {
    assert.throws(
      () => basket.add("UnknownCode"),
      { name: 'Error', message: 'Unknown product code: UnknownCode' }
    )
  })

  it('B01, G01', () => {
    basket.add("B01")
    basket.add("G01")
    assert.equal(basket.total(), 37.85)
  })

  it('R01, R01', () => {
    basket.add("R01")
    basket.add("R01")
    assert.equal(basket.total(), 54.38)
  })

  it('R01, G01', () => {
    basket.add("R01")
    basket.add("G01")
    assert.equal(basket.total(), 60.85)
  })

  it('B01, B01, R01, R01, R01', () => {
    basket.add("B01")
    basket.add("B01")
    basket.add("R01")
    basket.add("R01")
    basket.add("R01")
    assert.equal(basket.total(), 98.28)
  })
})
