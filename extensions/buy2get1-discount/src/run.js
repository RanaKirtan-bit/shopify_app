// @ts-check
import { DiscountApplicationStrategy } from "../generated/api";

const EMPTY_DISCOUNT = {
  discountApplicationStrategy: DiscountApplicationStrategy.First,
  discounts: [],
};

export function cartLinesDiscountsGenerateRun(input) {
  const targets = [];

  for (const line of input.cart.lines) {
    const quantity = line.quantity;

    // For every 3 units, 1 is free → discount = 1/3 of that line's value
    const freeUnits = Math.floor(quantity / 3);

    if (freeUnits > 0 && line.merchandise.__typename === "ProductVariant") {
      targets.push({
        cartLine: {
          id: line.id,
          quantity: freeUnits, // how many units get discounted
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