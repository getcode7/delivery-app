"use client";

import { useEffect, useState } from "react";

type Delivery = {
  id: string;
  address: string;
  status: "pendente" | "a caminho" | "entregue";
  driver: string;
};

const statusColors = {
  pendente: "bg-yellow-100 text-yellow-800",
  "a caminho": "bg-blue-100 text-blue-800",
  entregue: "bg-green-100 text-green-800",
};

export default function Home() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [address, setAddress] = useState("");
  const [driver, setDriver] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("deliveries");
    if (saved) setDeliveries(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("deliveries", JSON.stringify(deliveries));
  }, [deliveries]);

  const addDelivery = () => {
    if (!address.trim() || !driver.trim()) return;
    const d: Delivery = {
      id: Date.now().toString(),
      address,
      driver,
      status: "pendente",
    };
    setDeliveries([d, ...deliveries]);
    setAddress("");
    setDriver("");
  };

  const updateStatus = (id: string) => {
    setDeliveries(
      deliveries.map((d) => {
        if (d.id !== id) return d;
        const next =
          d.status === "pendente"
            ? "a caminho"
            : d.status === "a caminho"
            ? "entregue"
            : "pendente";
        return { ...d, status: next };
      })
    );
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Entregas</h1>

      <div className="bg-white p-4 rounded-lg shadow-sm mb-6 space-y-3">
        <input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Morada"
          className="w-full border px-3 py-2 rounded text-sm"
        />
        <input
          value={driver}
          onChange={(e) => setDriver(e.target.value)}
          placeholder="Estafeta"
          className="w-full border px-3 py-2 rounded text-sm"
        />
        <button
          onClick={addDelivery}
          className="bg-black text-white px-4 py-2 rounded text-sm"
        >
          Adicionar entrega
        </button>
      </div>

      <div className="space-y-3">
        {deliveries.map((d) => (
          <div
            key={d.id}
            className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center"
          >
            <div>
              <p className="font-medium">{d.address}</p>
              <p className="text-sm text-gray-500">Estafeta: {d.driver}</p>
            </div>
            <button
              onClick={() => updateStatus(d.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[d.status]}`}
            >
              {d.status}
            </button>
          </div>
        ))}

        {deliveries.length === 0 && (
          <p className="text-gray-500 text-center py-8">Nenhuma entrega ainda</p>
        )}
      </div>
    </main>
  );
}
