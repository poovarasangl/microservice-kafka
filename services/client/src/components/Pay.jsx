"use client";

import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { LaptopMinimalCheck, Loader2, ShoppingCart } from "lucide-react";
import Image from "next/image";

const Pay = ({ cart }) => {
  const total = cart.reduce((acc, item) => acc + item.price, 0).toFixed(2);

  const { isPending, isError, mutate, data } = useMutation({
    mutationFn: async (cart) => {
      const startTime = Date.now();
      const response = await axios.post("http://localhost:8000/payment-service", {
        cart,
      });
      const endTime = Date.now();
      const duration = (endTime - startTime) / 1000;
      return { ...response, duration };
    },
  });

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
      <div className="flex flex-col gap-8">
        <div>
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-sm font-medium tracking-wide text-[var(--text-muted)]">CART TOTAL</h1>
            <h2 className="text-2xl font-semibold text-[var(--text)]">${total}</h2>
          </div>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Shipping & taxes calculated at checkout
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <input
            type="checkbox"
            id="terms"
            className="h-4 w-4 accent-[var(--accent)]"
            defaultChecked={true}
          />
          <label htmlFor="terms">
            I agree to the{" "}
            <span className="font-medium text-[var(--accent)]">Terms and Conditions</span>
          </label>
        </div>
        <div className="flex items-center gap-2 text-[var(--text-muted)]">
          <span className="font-semibold text-sm">Saved Card:</span>
          <Image src="/visa.png" alt="card" width={30} height={20} />
          <span className="font-semibold text-xs">**** 3567</span>
          <span className="text-xs text-[var(--accent)]">(change)</span>
        </div>
        <button
          disabled={isPending}
          className="flex w-max cursor-pointer items-center gap-3 rounded-lg bg-[var(--accent)] px-5 py-3 text-white transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
          onClick={() => mutate(cart)}
        >
          <span className="text-sm font-medium tracking-wide">CHECKOUT</span>
          {isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <ShoppingCart className="w-4 h-4" />
          )}
        </button>
        {data && (
          <div className="flex items-center gap-2 text-sm text-emerald-600">
            <LaptopMinimalCheck className="w-5 h-5" />
            <span>
              Successful in{" "}
              <span
                className={`font-bold ${
                  data?.duration > 5 ? "text-amber-600" : "text-emerald-600"
                }`}
              >
                {data?.duration}
              </span>{" "}
              seconds
            </span>
          </div>
        )}
        {isError && <span className="text-sm text-rose-600">Something went wrong!</span>}
      </div>
    </div>
  );
};

export default Pay;
