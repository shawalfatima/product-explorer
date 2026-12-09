export default function cartReducer(cart, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = cart.find(item => item.id === action.product.id);
      if (existing) {
        return cart.map(item => item.id === existing.id
          ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...cart, { ...action.product, quantity: 1 }];
    }
    case 'REMOVE':
      return cart.filter(item => item.id !== action.id);
    case 'UPDATE_QUANTITY':
      if (!Number.isInteger(action.quantity) || action.quantity < 1) return cart;
      return cart.map(item => item.id === action.id
        ? { ...item, quantity: action.quantity } : item);
    default:
      return cart;
  }
}
