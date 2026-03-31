import { Minus } from "lucide-react";
import Image from "next/image";

import Pay from "@/components/Pay";

const Page = () => {
  const cart = [
    {
      id: 1,
      name: "Nike Air Max",
      price: 129.9,
      image: "/product1.png",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      id: 2,
      name: "Adidas Superstar Cap",
      price: 29.9,
      image: "/product2.png",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
    {
      id: 3,
      name: "Puma Yellow T-Shirt",
      price: 49.9,
      image: "/product3.png",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    },
  ];
  return (
    <div className="pb-10">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--text)]">Your Cart</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Review your items before completing checkout.
        </p>
      </div>
      <div className="flex flex-col justify-between gap-8 lg:flex-row">
        <div className="flex w-full flex-col gap-6 lg:w-2/3">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm md:flex-row"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={220}
                height={160}
                className="rounded-xl object-cover"
                quality={100}
              />
              <div className="flex w-full flex-col gap-3">
                <h3 className="text-lg font-semibold text-[var(--text)]">{item.name}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">{item.description}</p>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-[var(--text)]">
                    ${item.price.toFixed(2)}
                  </h2>
                  <div className="flex items-center gap-1 rounded-md bg-[var(--danger-soft)] px-2 py-1">
                    <Minus className="h-3 w-3 text-[var(--danger)]" />
                    <span className="text-xs font-medium text-[var(--danger)]">Remove</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="w-full lg:w-1/3">
          <Pay cart={cart} />
        </div>
      </div>
    </div>
  );
};

export default Page;
