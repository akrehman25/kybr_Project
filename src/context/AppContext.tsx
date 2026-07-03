import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  rating: number;
  reviewsCount: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  images: { [colorName: string]: string[] }; // Color key maps to list of image URLs
  details: string[];
  sizeFit: {
    shoulder: string;
    bust: string;
    length: string;
    sleeve: string;
  }[];
  materials: string;
}

export interface CartItem {
  product: Product;
  color: string;
  size: string;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatar?: string;
  likes: number;
}

export type Page = 'home' | 'shop' | 'product' | 'checkout' | 'success' | 'story' | 'collections';

interface AppContextType {
  activePage: Page;
  setActivePage: (page: Page) => void;
  selectedProductId: string;
  setSelectedProductId: (id: string) => void;
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, color: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, color: string, size: string) => void;
  updateCartQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  // Filters
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  selectedColors: string[];
  toggleColorFilter: (color: string) => void;
  selectedSizes: string[];
  toggleSizeFilter: (size: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  resetFilters: () => void;
  // Reviews
  productReviews: { [productId: string]: Review[] };
  addReview: (productId: string, review: Omit<Review, 'id' | 'date' | 'likes'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial reviews
const INITIAL_REVIEWS: { [productId: string]: Review[] } = {
  'kybr-tee-01': [
    {
      id: 'rev-1',
      author: 'Rehan F.',
      rating: 5,
      date: 'Yesterday',
      comment: 'Absolutely love the heavy-weight weave fabric. The fit is premium and relaxed, perfectly matching the street style in Dubai.',
      likes: 12,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop'
    },
    {
      id: 'rev-2',
      author: 'Helena J.',
      rating: 5,
      date: 'Yesterday',
      comment: 'The beige shade is perfect. Standard fit but feels luxurious. Highly breathable even in the high temperature here.',
      likes: 8,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop'
    },
    {
      id: 'rev-3',
      author: 'Sarah J.',
      rating: 4,
      date: '2 days ago',
      comment: 'Stitching is flawless and the ribbed neckline holds its shape after washing. Ordering the olive green next!',
      likes: 4,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=256&auto=format&fit=crop'
    },
    {
      id: 'rev-4',
      author: 'Tariq A.',
      rating: 5,
      date: '4 days ago',
      comment: 'Very premium packaging and fast delivery in Dubai. The fabric weight is exactly what I was looking for. 10/10.',
      likes: 15,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop'
    }
  ]
};

// Colors config
const PRODUCTS_COLORS = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#111111' },
  { name: 'Beige', hex: '#D7C3B3' },
  { name: 'Dark Green', hex: '#263F35' },
  { name: 'Sky Blue', hex: '#A4D5EF' }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('kybr-tee-01');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [productReviews, setProductReviews] = useState<{ [productId: string]: Review[] }>(INITIAL_REVIEWS);

  // Filter states
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 150]);

  // Product List (Signature launch product: KYBR Tee, plus complementary items)
  const products: Product[] = [
    {
      id: 'kybr-tee-01',
      name: 'KYBR SIGNATURE HEAVYWEIGHT TEE',
      price: 85,
      originalPrice: 110,
      category: 'T-Shirts',
      rating: 4.8,
      reviewsCount: 328,
      description: 'Engineered for ultimate structure and comfort. Made from 100% premium custom-weave organic cotton, this signature heavyweight tee offers a clean, relaxed drape, reinforced mock collar, and durability designed to withstand high temperatures. Designed in Dubai.',
      colors: PRODUCTS_COLORS,
      sizes: ['S', 'M', 'L'],
      images: {
        'White': ['/assets/tee-white-1.jpg', '/assets/tee-white-2.jpg', '/assets/tee-white-3.jpg'],
        'Black': ['/assets/tee-black-1.jpg', '/assets/tee-black-2.jpg', '/assets/tee-black-3.jpg'],
        'Beige': ['/assets/tee-beige-1.jpg', '/assets/tee-beige-2.jpg', '/assets/tee-beige-3.jpg'],
        'Dark Green': ['/assets/tee-olive-1.jpg', '/assets/tee-olive-2.jpg', '/assets/tee-olive-3.jpg'],
        'Sky Blue': ['/assets/tee-navy-1.jpg', '/assets/tee-navy-2.jpg', '/assets/tee-navy-3.jpg']
      },
      details: [
        '100% Organic Cotton Heavyweight Weave (280 GSM)',
        'Thick, double-stitched ribbed mock collar',
        'Drop-shoulder relaxed premium street silhouette',
        'Pre-shrunk, soft-washed finish for optimal texture',
        'Made ethically'
      ],
      sizeFit: [
        { shoulder: '50cm / 19.7in', bust: '116cm / 45.7in', length: '71cm / 28.0in', sleeve: '22cm / 8.7in' }, // S
        { shoulder: '52cm / 20.5in', bust: '122cm / 48.0in', length: '73cm / 28.7in', sleeve: '23cm / 9.1in' }, // M
        { shoulder: '54cm / 21.3in', bust: '128cm / 50.4in', length: '75cm / 29.5in', sleeve: '24cm / 9.4in' }  // L
      ],
      materials: '100% Premium Organic Heavy Cotton. Machine wash cold with similar colors. Line dry recommended to preserve structural collar. Made in UAE.'
    },
    // Supporting items to build full catalog
    {
      id: 'kybr-hoodie-01',
      name: 'KYBR ESSENTIAL CROPPED HOODIE',
      price: 135,
      category: 'Hoodies',
      rating: 4.7,
      reviewsCount: 42,
      description: 'Crafted with super-heavy French Terry cotton, this cropped-length hoodie features double-lined hood, no drawstrings for a modern clean look, and ribbed details.',
      colors: [
        { name: 'Black', hex: '#111111' },
        { name: 'Beige', hex: '#D7C3B3' }
      ],
      sizes: ['S', 'M', 'L'],
      images: {
        'Black': ['/assets/hoodie-black-1.jpg', '/assets/hoodie-black-2.jpg'],
        'Beige': ['/assets/hoodie-beige-1.jpg', '/assets/hoodie-beige-2.jpg']
      },
      details: [
        '100% Heavy French Terry Cotton (450 GSM)',
        'Double-layered structured hood without drawcords',
        'Relaxed boxy fit with slightly cropped hem',
        'Ribbed side panel inserts'
      ],
      sizeFit: [
        { shoulder: '54cm / 21.2in', bust: '120cm / 47.2in', length: '63cm / 24.8in', sleeve: '58cm / 22.8in' },
        { shoulder: '56cm / 22.0in', bust: '126cm / 49.6in', length: '65cm / 25.6in', sleeve: '60cm / 23.6in' },
        { shoulder: '58cm / 22.8in', bust: '132cm / 52.0in', length: '67cm / 26.4in', sleeve: '62cm / 24.4in' }
      ],
      materials: '100% Cotton. Wash inside out. Dry flat. Designed for longevity.'
    },
    {
      id: 'kybr-pant-01',
      name: 'KYBR RELAXED SWEATPANTS',
      price: 110,
      category: 'Pants',
      rating: 4.6,
      reviewsCount: 29,
      description: 'Match with the tee or hoodie. Relaxed leg sweatpants with elasticated waistband and internal drawstrings. Perfect drape with hidden side zipper pockets.',
      colors: [
        { name: 'Black', hex: '#111111' },
        { name: 'Beige', hex: '#D7C3B3' },
        { name: 'Dark Green', hex: '#263F35' }
      ],
      sizes: ['S', 'M', 'L'],
      images: {
        'Black': ['/assets/pants-black-1.jpg'],
        'Beige': ['/assets/pants-beige-1.jpg'],
        'Dark Green': ['/assets/pants-olive-1.jpg']
      },
      details: [
        '100% French Terry Cotton (400 GSM)',
        'Relaxed straight-leg cut with elasticated bottom cuffs',
        'Zip pockets for phone/cards',
        'Thick waistband with metal tip internal drawstring'
      ],
      sizeFit: [
        { shoulder: 'N/A', bust: 'Waist: 72cm', length: 'Inseam: 78cm', sleeve: 'Outseam: 104cm' },
        { shoulder: 'N/A', bust: 'Waist: 76cm', length: 'Inseam: 80cm', sleeve: 'Outseam: 106cm' },
        { shoulder: 'N/A', bust: 'Waist: 80cm', length: 'Inseam: 82cm', sleeve: 'Outseam: 108cm' }
      ],
      materials: '100% Heavy French Terry. Low heat iron. UAE local delivery.'
    }
  ];

  // Cart operations
  const addToCart = (product: Product, color: string, size: string, quantity: number) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.color === color && item.size === size
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }

      return [...prevCart, { product, color, size, quantity }];
    });
    setIsCartOpen(true); // Automatically open the cart drawer when adding an item
  };

  const removeFromCart = (productId: string, color: string, size: string) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.product.id === productId && item.color === color && item.size === size))
    );
  };

  const updateCartQuantity = (productId: string, color: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.color === color && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Filter operations
  const toggleColorFilter = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const toggleSizeFilter = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const resetFilters = () => {
    setCategoryFilter('All');
    setSelectedColors([]);
    setSelectedSizes([]);
    setPriceRange([0, 150]);
  };

  const addReview = (productId: string, review: Omit<Review, 'id' | 'date' | 'likes'>) => {
    const newReview: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      date: 'Just now',
      likes: 0
    };
    setProductReviews((prevReviews) => ({
      ...prevReviews,
      [productId]: [newReview, ...(prevReviews[productId] || [])]
    }));
  };

  // Keep track of page navigations and automatically scroll to top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage, selectedProductId]);

  return (
    <AppContext.Provider
      value={{
        activePage,
        setActivePage,
        selectedProductId,
        setSelectedProductId,
        products,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        categoryFilter,
        setCategoryFilter,
        selectedColors,
        toggleColorFilter,
        selectedSizes,
        toggleSizeFilter,
        priceRange,
        setPriceRange,
        resetFilters,
        productReviews,
        addReview
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
