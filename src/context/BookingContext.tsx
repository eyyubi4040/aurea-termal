import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import {
  SUITES,
  BOARD_PLANS,
  BOOKING_ADDONS,
  getDefaultDates,
  diffNights,
  type SuiteRoom,
  type BoardPlan,
} from "../data/resortData";

export type PaymentMethod = "hotel" | "card" | "eft";

export interface GuestDetails {
  fullName: string;
  email: string;
  phone: string;
  arrivalTime: string;
  specialRequests: string;
  pillowPreference: string;
}

export interface ConfirmedReservation {
  pnr: string;
  createdAt: string;
  suiteId: string;
  suiteName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  boardPlanName: string;
  addOnNames: string[];
  paymentMethod: PaymentMethod;
  guest: GuestDetails;
  otaTotal: number;
  directTotal: number;
  totalSaved: number;
}

interface BookingContextValue {
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  selectedSuiteId: string;
  selectedSuite: SuiteRoom;
  boardPlanId: BoardPlan["id"];
  selectedBoardPlan: BoardPlan;
  selectedAddOnIds: string[];
  promoCode: string;
  promoApplied: boolean;
  paymentMethod: PaymentMethod;
  guest: GuestDetails;
  pricing: {
    otaRoomTotal: number;
    directRoomTotal: number;
    boardTotal: number;
    addOnsTotal: number;
    promoExtraDiscount: number;
    eftDiscount: number;
    otaGrandTotal: number;
    finalTotal: number;
    totalSaved: number;
  };
  reservations: ConfirmedReservation[];
  setCheckIn: (date: string) => void;
  setCheckOut: (date: string) => void;
  setAdults: (count: number) => void;
  setChildren: (count: number) => void;
  setSelectedSuiteId: (id: string) => void;
  setBoardPlanId: (id: BoardPlan["id"]) => void;
  toggleAddOn: (id: string) => void;
  setPromoCode: (code: string) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  updateGuest: (patch: Partial<GuestDetails>) => void;
  confirmReservation: () => ConfirmedReservation;
  findReservationByPnr: (pnr: string) => ConfirmedReservation | undefined;
}

const STORAGE_KEY = "aurea_termal_reservations_v1";

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children: childrenNodes }: { children: React.ReactNode }) {
  const defaults = useMemo(() => getDefaultDates(), []);
  const [checkIn, setCheckInState] = useState(defaults.checkIn);
  const [checkOut, setCheckOutState] = useState(defaults.checkOut);
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [selectedSuiteId, setSelectedSuiteId] = useState(SUITES[0].id);
  const [boardPlanId, setBoardPlanId] = useState<BoardPlan["id"]>("hb");
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [promoCode, setPromoCode] = useState("DIREKT18");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("hotel");

  const [guest, setGuest] = useState<GuestDetails>({
    fullName: "",
    email: "",
    phone: "",
    arrivalTime: "14:00 - 16:00",
    specialRequests: "",
    pillowPreference: "Ortopedik Visco",
  });

  const [reservations, setReservations] = useState<ConfirmedReservation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota issues
    }
  }, [reservations]);

  const setCheckIn = (date: string) => {
    setCheckInState(date);
    if (date >= checkOut) {
      const next = new Date(date);
      next.setDate(next.getDate() + 2);
      setCheckOutState(next.toISOString().split("T")[0]);
    }
  };

  const setCheckOut = (date: string) => {
    if (date > checkIn) {
      setCheckOutState(date);
    }
  };

  const nights = diffNights(checkIn, checkOut);
  const selectedSuite = SUITES.find((s) => s.id === selectedSuiteId) ?? SUITES[0];
  const selectedBoardPlan = BOARD_PLANS.find((b) => b.id === boardPlanId) ?? BOARD_PLANS[0];

  const normalizedPromo = promoCode.trim().toUpperCase();
  const promoApplied = normalizedPromo === "DIREKT18" || normalizedPromo === "AUREA2027" || normalizedPromo === "TERMAL5";

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const updateGuest = (patch: Partial<GuestDetails>) => {
    setGuest((prev) => ({ ...prev, ...patch }));
  };

  const pricing = useMemo(() => {
    const extraGuestMultiplier = adults > 2 ? 1 + (adults - 2) * 0.28 : 1;
    const otaRoomTotal = Math.round(selectedSuite.otaNightlyPrice * nights * extraGuestMultiplier);
    const directRoomTotal = Math.round(selectedSuite.directNightlyPrice * nights * extraGuestMultiplier);
    const boardTotal = selectedBoardPlan.extraPerAdultPerNight * adults * nights;

    const addOnsTotal = selectedAddOnIds.reduce((sum, id) => {
      const addon = BOOKING_ADDONS.find((a) => a.id === id);
      if (!addon) return sum;
      if (addon.id === "volcanic-stone-massage") {
        return sum + addon.price * adults;
      }
      return sum + addon.price;
    }, 0);

    const promoExtraDiscount =
      normalizedPromo === "TERMAL5" || normalizedPromo === "AUREA2027"
        ? Math.round(directRoomTotal * 0.05)
        : 0;

    const subtotalBeforePayment = directRoomTotal + boardTotal + addOnsTotal - promoExtraDiscount;
    const eftDiscount = paymentMethod === "eft" ? Math.round(subtotalBeforePayment * 0.03) : 0;
    const finalTotal = subtotalBeforePayment - eftDiscount;
    const otaGrandTotal = otaRoomTotal + boardTotal + addOnsTotal;
    const totalSaved = Math.max(0, otaGrandTotal - finalTotal);

    return {
      otaRoomTotal,
      directRoomTotal,
      boardTotal,
      addOnsTotal,
      promoExtraDiscount,
      eftDiscount,
      otaGrandTotal,
      finalTotal,
      totalSaved,
    };
  }, [selectedSuite, nights, adults, selectedBoardPlan, selectedAddOnIds, normalizedPromo, paymentMethod]);

  const confirmReservation = (): ConfirmedReservation => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const pnr = `AUR-27-${randomCode}`;
    const addOnNames = selectedAddOnIds
      .map((id) => BOOKING_ADDONS.find((a) => a.id === id)?.name)
      .filter((v): v is string => Boolean(v));

    const record: ConfirmedReservation = {
      pnr,
      createdAt: new Date().toISOString(),
      suiteId: selectedSuite.id,
      suiteName: selectedSuite.name,
      checkIn,
      checkOut,
      nights,
      adults,
      children: childrenCount,
      boardPlanName: selectedBoardPlan.name,
      addOnNames,
      paymentMethod,
      guest: { ...guest },
      otaTotal: pricing.otaGrandTotal,
      directTotal: pricing.finalTotal,
      totalSaved: pricing.totalSaved,
    };

    setReservations((prev) => [record, ...prev]);
    return record;
  };

  const findReservationByPnr = (pnr: string) => {
    const target = pnr.trim().toUpperCase();
    return reservations.find((r) => r.pnr.toUpperCase() === target);
  };

  return (
    <BookingContext.Provider
      value={{
        checkIn,
        checkOut,
        nights,
        adults,
        children: childrenCount,
        selectedSuiteId,
        selectedSuite,
        boardPlanId,
        selectedBoardPlan,
        selectedAddOnIds,
        promoCode,
        promoApplied,
        paymentMethod,
        guest,
        pricing,
        reservations,
        setCheckIn,
        setCheckOut,
        setAdults,
        setChildren: setChildrenCount,
        setSelectedSuiteId,
        setBoardPlanId,
        toggleAddOn,
        setPromoCode,
        setPaymentMethod,
        updateGuest,
        confirmReservation,
        findReservationByPnr,
      }}
    >
      {childrenNodes}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
