export const DISCOUNT_CODE = "MAXLUBISIUSIAKI";
export const DISCOUNT_PERCENT = 67;
export const DELIVERY_COST = 19;

const roundMoney = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

const sameVariant = (item, productId, option) =>
  item.id === productId && item.option === option;

export function addToCart(cart, product, quantity = 1) {
  const nextQuantity = Number(quantity);

  if (!Number.isFinite(nextQuantity) || nextQuantity <= 0) {
    return [...cart];
  }

  const existingIndex = cart.findIndex((item) =>
    sameVariant(item, product.id, product.option),
  );

  if (existingIndex === -1) {
    return [
      ...cart,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        option: product.option,
        quantity: nextQuantity,
      },
    ];
  }

  return cart.map((item, index) =>
    index === existingIndex
      ? { ...item, quantity: item.quantity + nextQuantity }
      : item,
  );
}

export function updateQuantity(cart, productId, option, quantity) {
  const nextQuantity = Number(quantity);

  if (!Number.isFinite(nextQuantity) || nextQuantity <= 0) {
    return removeFromCart(cart, productId, option);
  }

  return cart.map((item) =>
    sameVariant(item, productId, option)
      ? { ...item, quantity: nextQuantity }
      : item,
  );
}

export function removeFromCart(cart, productId, option) {
  return cart.filter((item) => !sameVariant(item, productId, option));
}

export function applyDiscountCode(code) {
  if (String(code).trim().toUpperCase() !== DISCOUNT_CODE) {
    return null;
  }

  return {
    code: DISCOUNT_CODE,
    percent: DISCOUNT_PERCENT,
    message: "Kod rabatowy został zastosowany. Otrzymujesz 67% zniżki!",
  };
}

export function calculateCartTotals(cart, discount) {
  const itemsValue = roundMoney(
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
  );
  const delivery = itemsValue > 0 ? DELIVERY_COST : 0;
  const discountPercent = discount?.percent ?? 0;
  const discountValue = roundMoney(itemsValue * (discountPercent / 100));
  const total = roundMoney(itemsValue - discountValue + delivery);

  return {
    itemsValue,
    delivery,
    discountValue,
    total,
  };
}
