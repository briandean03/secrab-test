import create from 'zustand';
import { Part } from '../types';
import toast from 'react-hot-toast';
import { calculateShippingWeight } from '../utils/weightCalculator';

interface CartItem extends Part {
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  total: number;
  addToCart: (product: Part) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  allItemsHaveVendorLTA: () => boolean;
}

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  total: 0,
  addToCart: (product) =>
    set((state) => {
      const existingItem = state.items.find((item) => item.id === product.id);

      if (!product.stock_status || product.stock_status !== 'instock') {
        toast.error('Sorry, this item is out of stock');
        return state;
      }

      const productVendorId = product.attributes?.find(attr => attr.name === 'Vendor_ID')?.options[0];

      if (state.items.length > 0) {
        const cartVendorId = state.items[0].attributes?.find(attr => attr.name === 'Vendor_ID')?.options[0];
        if (cartVendorId && productVendorId && cartVendorId !== productVendorId) {
          toast.error('This product must be ordered separately. Please remove any other items from your cart before proceeding.');
          return state;
        }
      }

      const currentQuantity = existingItem ? existingItem.quantity : 0;
      const newQuantity = currentQuantity + 1;

      if (newQuantity > product.stock_quantity) {
        toast.error('Sorry, you cannot add more than available stock');
        return state;
      }

      // Calculate the shipping weight for the product
      const shippingWeight = calculateShippingWeight(
        Number(product.weight), // Assuming product has a weight property
        Number(product.dimensions.length), // Assuming product has a length property
        Number(product.dimensions.width),  // Assuming product has a width property
        Number(product.dimensions.height)  // Assuming product has a height property
      );

      if (existingItem) {
        toast.success(`Updated quantity of ${product.name} in cart`);
        return {
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: newQuantity, weight: shippingWeight }
              : item
          ),
          total: Number(state.total) + Number(product.price),
        };
      }

      toast.success(`Added ${product.name} to cart`);
      return {
        items: [...state.items, { ...product, quantity: 1, weight: shippingWeight }],
        total: Number(state.total) + Number(product.price),
      };
    }),
  removeFromCart: (productId) =>
    set((state) => {
      const item = state.items.find((item) => item.id === productId);
      if (item) {
        toast.success(`Removed ${item.name} from cart`);
      }
      return {
        items: state.items.filter((item) => item.id !== productId),
        total: Number(state.total) - (item ? Number(item.price) * Number(item.quantity) : 0),
      };
    }),
  updateQuantity: (productId, quantity) =>
    set((state) => {
      const item = state.items.find((item) => item.id === productId);
      if (!item) return state;

      const oldTotal = Number(item.price) * Number(item.quantity);
      const newTotal = Number(item.price) * Number(quantity);

      toast.success(`Updated quantity of ${item.name} to ${quantity}`);
      return {
        items: state.items.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        ),
        total: Number(state.total) - Number(oldTotal) + Number(newTotal),
      };
    }),
  clearCart: () => {
    toast.success('Cart cleared');
    set({ items: [], total: 0 });
  },
  allItemsHaveVendorLTA: () => {
    const items = get().items;
    const allHaveLTA = items.every(item => {
      const vendorAttribute = item.attributes.find(attr => attr.name === "Vendor_ID");
      return vendorAttribute && vendorAttribute.options.some(option => option.startsWith("LTA"));
    });

    return allHaveLTA;
  }
}));