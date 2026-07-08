// @ts-check
import { DiscountApplicationStrategy } from "../generated/api";

const EMPTY_DISCOUNT = {
  discountApplicationStrategy: DiscountApplicationStrategy.First,
  discounts: [],
};

export function run(input) {
  const targets = [];

  for (const line of input.cart.lines) {
    const quantity = line.quantity;
    const freeUnits = Math.floor(quantity / 3);

    if (freeUnits > 0 && line.merchandise.__typename === "ProductVariant") {
      targets.push({
        productVariant: {
          id: line.merchandise.id,
          quantity: freeUnits,
        },
      });
    }
  }

  if (targets.length === 0) {
    return EMPTY_DISCOUNT;
  }

  return {
    discountApplicationStrategy: DiscountApplicationStrategy.First,
    discounts: [
      {
        targets,
        value: {
          percentage: {
            value: "100",
          },
        },
        message: "Buy 2 Get 1 Free",
      },
    ],
  };
}