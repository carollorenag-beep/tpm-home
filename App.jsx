import React, { useState, useEffect } from "react";
import { User, Calendar, Package, Pill } from "lucide-react";
import "tailwindcss/tailwind.css";

const App = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || { name: "", age: "", location: "" });
  const [cycle, setCycle] = useState(JSON.parse(localStorage.getItem("cycle")) || { start: "", length: 28 });
  const [products, setProducts] = useState(JSON.parse(localStorage.getItem("products")) || []);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("cycle", JSON.stringify(cycle));
    localStorage.setItem("products", JSON.stringify(products));
  }, [user, cycle, products]);

  return (
    <div className="min-h-screen bg-pink-50 p-4">
      <h1 className="text-2xl font-bold text-pink-600 mb-4">Meu Ciclo</h1>
      <div className="grid gap-4">
        <div className="p-4 bg-white shadow rounded-2xl flex items-center gap-2">
          <User className="text-pink-500" />
          <input className="border p-2 rounded w-full" placeholder="Seu nome" value={user.name} onChange={e => setUser({ ...user, name: e.target.value })} />
        </div>

        <div className="p-4 bg-white shadow rounded-2xl flex items-center gap-2">
          <Calendar className="text-pink-500" />
          <input type="date" className="border p-2 rounded w-full" value={cycle.start} onChange={e => setCycle({ ...cycle, start: e.target.value })} />
        </div>

        <div className="p-4 bg-white shadow rounded-2xl flex items-center gap-2">
          <Package className="text-pink-500" />
          <button className="bg-pink-500 text-white px-4 py-2 rounded-lg" onClick={() => setProducts([...products, "Chocolate"])}>Adicionar Chocolate</button>
        </div>

        <div className="p-4 bg-white shadow rounded-2xl flex items-center gap-2">
          <Pill className="text-pink-500" />
          <button className="bg-pink-500 text-white px-4 py-2 rounded-lg" onClick={() => setProducts([...products, "Analgésico"])}>Adicionar Analgésico</button>
        </div>
      </div>
    </div>
  );
};

export default App;