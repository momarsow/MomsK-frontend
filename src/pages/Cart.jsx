import React from "react";
import { useCart } from "../contexts/CartContext";

export default function Cart() {
  const { cartItems, updateQty, removeFromCart, total } = useCart();

  if (cartItems.length === 0) {
    return <p>Votre panier est vide.</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Votre panier</h1>
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center bg-white p-4 rounded shadow-md"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded mr-4"
            />
            <div className="flex-1">
              <h2 className="font-bold">{item.name}</h2>
              <p className="text-gray-600">${item.price}</p>
              <div className="mt-2 flex items-center space-x-2">
                <button
                  onClick={() => updateQty(item.id, item.qty - 1)}
                  className="px-2 bg-gray-200 rounded"
                >
                  -
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  className="px-2 bg-gray-200 rounded"
                >
                  +
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-4 text-red-500 hover:underline"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 text-right text-xl font-bold">Total : ${total}</div>
    </div>
  );
}
