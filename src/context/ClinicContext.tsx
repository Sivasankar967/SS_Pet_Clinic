import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BLOOD_DONORS,
  INITIAL_LOST_FOUND,
  INITIAL_PETS,
} from '../data/clinicData';
import {
  AppointmentRecord,
  BloodDonor,
  CartItem,
  LostFoundPost,
  OrderRecord,
  PetProfile,
  RoutePath,
  Species,
  StoreProduct,
} from '../types';
import { detectWebGLSupport, makeId, scrollToTopSmooth } from '../utils/format';

interface BookingPrefill {
  species?: Species;
  serviceId?: string;
  doctorName?: string;
  petName?: string;
}

interface ToastMessage {
  id: string;
  text: string;
  tone?: 'info' | 'success' | 'alert';
}

interface ClinicContextValue {
  route: RoutePath;
  navigate: (path: RoutePath, opts?: { prefill?: BookingPrefill }) => void;
  bookingPrefill: BookingPrefill | null;
  clearBookingPrefill: () => void;

  // Cart
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: StoreProduct, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  cartCount: number;
  cartSubtotal: number;
  placeOrder: (city: string, customerName: string) => OrderRecord;
  orders: OrderRecord[];

  // Appointments
  appointments: AppointmentRecord[];
  addAppointment: (appt: Omit<AppointmentRecord, 'id' | 'status' | 'createdAt'>) => AppointmentRecord;

  // Pets / Passport
  pets: PetProfile[];
  addPet: (pet: Omit<PetProfile, 'id' | 'passportNumber' | 'weightHistory' | 'vaccines'>) => PetProfile;

  // Membership
  activeMembership: { tierId: string; tierName: string; billing: 'monthly' | 'annual'; startedAt: string } | null;
  activateMembership: (tierId: string, tierName: string, billing: 'monthly' | 'annual') => void;

  // Community
  bloodDonors: BloodDonor[];
  addBloodDonor: (donor: Omit<BloodDonor, 'id' | 'verified'>) => void;
  lostFoundPosts: LostFoundPost[];
  addLostFoundPost: (post: Omit<LostFoundPost, 'id'>) => void;

  // UI & Perf
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  liteMode: boolean;
  setLiteMode: (lite: boolean) => void;
  webglSupported: boolean;
  notify: (text: string, tone?: 'info' | 'success' | 'alert') => void;
  toasts: ToastMessage[];
}

const STORAGE_KEY = 'ss_pet_clinic_state_v1';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/worlds/paw-kingdom',
  '/worlds/whisker-garden',
  '/worlds/feather-paradise',
  '/services',
  '/booking',
  '/store',
  '/membership',
  '/passport',
  '/community',
  '/knowledge',
];

function parseHashRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  return VALID_ROUTES.includes(raw as RoutePath) ? (raw as RoutePath) : '/';
}

const ClinicContext = createContext<ClinicContextValue | null>(null);

export const ClinicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RoutePath>(() => parseHashRoute());
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [webglSupported] = useState<boolean>(() => detectWebGLSupport());
  const [liteMode, setLiteMode] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const loadPersisted = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const persisted = loadPersisted();

  const [cart, setCart] = useState<CartItem[]>(persisted?.cart ?? []);
  const [orders, setOrders] = useState<OrderRecord[]>(
    persisted?.orders ?? [
      {
        id: 'ORD-4821',
        date: '12 Dec 2026',
        items: [
          { name: 'Neem & Oat Calming Hydro Wash', qty: 1, price: 549 },
          { name: 'Ragi & Chicken Freeze-Dried Bites', qty: 2, price: 420 },
        ],
        total: 1389,
        city: 'Chennai',
        status: 'Delivered',
      },
    ],
  );
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(
    persisted?.appointments ?? [
      {
        id: 'SS-APT-3092',
        petName: 'Babu',
        species: 'dog',
        serviceId: 'vaccination',
        serviceTitle: 'Vaccination & Immunity',
        doctorName: 'Dr. Arjun Sundaram',
        date: '2027-01-12',
        timeSlot: '10:30 AM',
        ownerName: 'Priya Venkatesh',
        phone: '+91 98401 44210',
        city: 'Chennai',
        notes: 'Annual anti-rabies booster check',
        whatsappUpdates: true,
        fee: 950,
        status: 'Confirmed',
        createdAt: '20 Dec 2026',
      },
    ],
  );
  const [pets, setPets] = useState<PetProfile[]>(persisted?.pets ?? INITIAL_PETS);
  const [bloodDonors, setBloodDonors] = useState<BloodDonor[]>(
    persisted?.bloodDonors ?? INITIAL_BLOOD_DONORS,
  );
  const [lostFoundPosts, setLostFoundPosts] = useState<LostFoundPost[]>(
    persisted?.lostFoundPosts ?? INITIAL_LOST_FOUND,
  );
  const [activeMembership, setActiveMembership] = useState(
    persisted?.activeMembership ?? null,
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart,
          orders,
          appointments,
          pets,
          bloodDonors,
          lostFoundPosts,
          activeMembership,
        }),
      );
    } catch {
      // ignore storage quota errors
    }
  }, [cart, orders, appointments, pets, bloodDonors, lostFoundPosts, activeMembership]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      setMenuOpen(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const notify = (text: string, tone: 'info' | 'success' | 'alert' = 'success') => {
    const id = makeId('toast');
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const navigate = (path: RoutePath, opts?: { prefill?: BookingPrefill }) => {
    if (opts?.prefill) {
      setBookingPrefill(opts.prefill);
    }
    setMenuOpen(false);
    if (window.location.hash !== `#${path}`) {
      window.location.hash = `#${path}`;
    }
    setRoute(path);
    scrollToTopSmooth();
  };

  const addToCart = (product: StoreProduct, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.product.id === product.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { product, qty }];
    });
    notify(`Added ${product.name} to cart`, 'success');
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => prev.map((c) => (c.product.id === productId ? { ...c, qty } : c)));
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((c) => c.product.id !== productId));
  };

  const cartCount = cart.reduce((acc, c) => acc + c.qty, 0);
  const cartSubtotal = cart.reduce((acc, c) => acc + c.product.price * c.qty, 0);

  const placeOrder = (city: string, _customerName: string): OrderRecord => {
    const shipping = cartSubtotal >= 1499 ? 0 : 99;
    const order: OrderRecord = {
      id: makeId('ORD'),
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      items: cart.map((c) => ({ name: c.product.name, qty: c.qty, price: c.product.price })),
      total: cartSubtotal + shipping,
      city,
      status: 'Processing',
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    notify(`Order ${order.id} placed successfully!`, 'success');
    return order;
  };

  const addAppointment = (
    appt: Omit<AppointmentRecord, 'id' | 'status' | 'createdAt'>,
  ): AppointmentRecord => {
    const record: AppointmentRecord = {
      ...appt,
      id: makeId('SS-APT'),
      status: 'Confirmed',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setAppointments((prev) => [record, ...prev]);
    notify(`Appointment ${record.id} confirmed for ${record.petName}!`, 'success');
    return record;
  };

  const addPet = (
    pet: Omit<PetProfile, 'id' | 'passportNumber' | 'weightHistory' | 'vaccines'>,
  ): PetProfile => {
    const newPet: PetProfile = {
      ...pet,
      id: makeId('pet'),
      passportNumber: `SS-IN-2026-${Math.floor(1200 + Math.random() * 8000)}`,
      weightHistory: [
        { month: 'Oct', kg: Math.max(0.02, +(pet.weightKg * 0.96).toFixed(2)) },
        { month: 'Nov', kg: Math.max(0.02, +(pet.weightKg * 0.98).toFixed(2)) },
        { month: 'Dec', kg: pet.weightKg },
      ],
      vaccines: [
        { name: 'Baseline Wellness Clearance', dueDate: 'Scheduled', status: 'Up to Date' },
        { name: 'Species Core Booster', dueDate: 'In 60 days', status: 'Due Soon' },
      ],
    };
    setPets((prev) => [newPet, ...prev]);
    notify(`Digital Passport created for ${newPet.name}!`, 'success');
    return newPet;
  };

  const activateMembership = (tierId: string, tierName: string, billing: 'monthly' | 'annual') => {
    setActiveMembership({
      tierId,
      tierName,
      billing,
      startedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });
    notify(`PawPass ${tierName} activated!`, 'success');
  };

  const addBloodDonor = (donor: Omit<BloodDonor, 'id' | 'verified'>) => {
    const rec: BloodDonor = {
      ...donor,
      id: makeId('bd'),
      verified: false,
    };
    setBloodDonors((prev) => [rec, ...prev]);
    notify(`${donor.petName} registered for donor screening!`, 'success');
  };

  const addLostFoundPost = (post: Omit<LostFoundPost, 'id'>) => {
    const rec: LostFoundPost = {
      ...post,
      id: makeId('lf'),
    };
    setLostFoundPosts((prev) => [rec, ...prev]);
    notify(`${post.type} alert published for ${post.petName}`, 'info');
  };

  return (
    <ClinicContext.Provider
      value={{
        route,
        navigate,
        bookingPrefill,
        clearBookingPrefill: () => setBookingPrefill(null),
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        cartCount,
        cartSubtotal,
        placeOrder,
        orders,
        appointments,
        addAppointment,
        pets,
        addPet,
        activeMembership,
        activateMembership,
        bloodDonors,
        addBloodDonor,
        lostFoundPosts,
        addLostFoundPost,
        menuOpen,
        setMenuOpen,
        chatOpen,
        setChatOpen,
        liteMode,
        setLiteMode,
        webglSupported,
        notify,
        toasts,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
};

export function useClinic() {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error('useClinic must be used within ClinicProvider');
  return ctx;
}
