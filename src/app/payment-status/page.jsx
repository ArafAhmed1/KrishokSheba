"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, AlertCircle, ArrowLeft, ShoppingBag, RotateCcw } from "lucide-react";
import Link from "next/link";

const FONT = { fontFamily: "'Josefin Sans', sans-serif" };

const CONFIG = {
  success: {
    icon: CheckCircle,
    color: "#303F9F",
    bg: "#E8ECFA",
    border: "#A0A2E6",
    title: "Payment Successful!",
    sub: "Your order has been placed. The farmer will confirm it shortly.",
    emoji: "🌾",
  },
  failed: {
    icon: XCircle,
    color: "#c0392b",
    bg: "#fdf0ef",
    border: "#f5c6c2",
    title: "Payment Failed",
    sub: "Something went wrong with your payment. You have not been charged.",
    emoji: "❌",
  },
  cancelled: {
    icon: AlertCircle,
    color: "#E99B3C",
    bg: "#FFF4D6",
    border: "#f5dea0",
    title: "Payment Cancelled",
    sub: "You cancelled the payment. Your order was not placed.",
    emoji: "⚠️",
  },
  error: {
    icon: AlertCircle,
    color: "#7f8c8d",
    bg: "#f4f6f7",
    border: "#d5dbdb",
    title: "Something Went Wrong",
    sub: "We couldn't process your request. Please try again.",
    emoji: "🔧",
  },
};

function PaymentStatusContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const status = searchParams.get("status") || "error";
  const tranId = searchParams.get("tran_id");

  const cfg = CONFIG[status] || CONFIG.error;
  const Icon = cfg.icon;

  

  useEffect(() => {
    const urlToken = searchParams.get("token");
    if (urlToken) {
      localStorage.setItem("authToken", urlToken);
      const url = new URL(window.location.href);
      url.searchParams.delete("token");
      window.history.replaceState({}, "", url.toString());
    }
  }, []);



  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: "#f7f5ef" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div
          className="rounded-2xl overflow-hidden shadow-lg border"
          style={{ borderColor: cfg.border, backgroundColor: "white" }}
        >
          <div className="h-1.5" style={{ backgroundColor: cfg.color }} />

          <div
            className="flex flex-col items-center pt-12 pb-8 px-8"
            style={{ backgroundColor: cfg.bg }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-24 h-24 rounded-full flex items-center justify-center mb-5 border-4"
              style={{ backgroundColor: "white", borderColor: cfg.border }}
            >
              <Icon size={44} style={{ color: cfg.color }} strokeWidth={1.5} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-2xl font-bold text-center"
              style={{ ...FONT, color: "#19224A" }}
            >
              {cfg.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="text-sm text-center mt-2 leading-relaxed"
              style={{ color: "#555D78" }}
            >
              {cfg.sub}
            </motion.p>
          </div>

          {tranId && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mx-6 my-5 p-3 rounded-lg border flex items-center justify-between"
              style={{ backgroundColor: "#f7f5ef", borderColor: "#D7DDF2" }}
            >
              <div>
                <p
                  className="text-[10px] uppercase tracking-widest mb-0.5"
                  style={{ color: "#555D78", ...FONT }}
                >
                  Transaction ID
                </p>
                <p
                  className="text-[13px] font-bold"
                  style={{ color: "#19224A", ...FONT }}
                >
                  {tranId}
                </p>
              </div>
              <span className="text-2xl">{cfg.emoji}</span>
            </motion.div>
          )}



          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="flex flex-col gap-3 px-6 pb-8 pt-2"
          >
            {status === "success" && (
              <Link
                href="/buyer/orders"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-[13px] uppercase tracking-wide text-white transition-colors"
                style={{ backgroundColor: cfg.color, ...FONT }}
              >
                <ShoppingBag size={16} /> View My Orders
              </Link>
            )}

            {(status === "failed" || status === "cancelled") && (
              <button
                onClick={() => router.back()}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-[13px] uppercase tracking-wide text-white transition-colors"
                style={{ backgroundColor: cfg.color, ...FONT }}
              >
                <RotateCcw size={16} /> Try Again
              </button>
            )}

            <Link
              href="/crops"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-[13px] uppercase tracking-wide border transition-colors"
              style={{
                borderColor: "#D7DDF2",
                color: "#3A3B5C",
                backgroundColor: "white",
                ...FONT,
              }}
            >
              <ArrowLeft size={16} /> Back to Crops
            </Link>
          </motion.div>
        </div>

        <p className="text-center text-[11px] mt-4" style={{ color: "#8A8BAB" }}>
          Powered by SSLCommerz · Secure Payment Gateway
        </p>
      </motion.div>
    </div>
  );
}

export default function PaymentStatusPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen flex items-center justify-center"
          style={{ backgroundColor: "#f7f5ef" }}
        >
          <p style={{ color: "#555D78", fontFamily: "'Josefin Sans', sans-serif" }}>
            Loading...
          </p>
        </div>
      }
    >
      <PaymentStatusContent />
    </Suspense>
  );
}