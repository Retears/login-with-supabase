"use client";

import { useEffect, useState } from "react";

export default function PanelControl() {
  const [pedidos, setPedidos] = useState([]);
  const [productos, setProductos] = useState([]);

  // 🔥 Simulación (luego conectas Supabase aquí)
  useEffect(() => {
    setPedidos([
      { id: 10020, cliente: "Muebles.cl", estado: "Pagado" },
      { id: 10030, cliente: "Fabrica.ca", estado: "Por pagar" },
    ]);

    setProductos([
      {
        id: 1,
        nombre: "Silla",
        salida: 20,
        stock: 15,
        cliente: "Juan",
        telefono: "123456789",
      },
    ]);
  }, []);

  return (
    <div className="p-4 md:p-6 space-y-6 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">Estado de pedido</h1>
        <p className="text-gray-500 text-sm">
          Resumen en tiempo real de tus pedidos
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { title: "Embalando", value: 12 },
          { title: "Revisión", value: 8 },
          { title: "Enviado", value: 24 },
          { title: "Recibido", value: 16 },
          { title: "Devueltos", value: 5 },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow p-4 flex flex-col items-center justify-center border border-yellow-400"
          >
            <div className="text-yellow-500 text-3xl mb-2">📦</div>
            <p className="text-sm text-gray-500">{item.title}</p>
            <p className="text-xl font-bold">{item.value}</p>
          </div>
        ))}
      </div>

      {/* TABLAS */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* PRODUCTOS ENVIADOS */}
        <div className="bg-white rounded-2xl shadow border border-yellow-400">
          <div className="bg-yellow-400 text-black px-4 py-2 rounded-t-2xl font-semibold">
            Productos enviados
          </div>

          <div className="overflow-x-auto p-4">
            <table className="w-full text-sm">
              <thead className="text-gray-500">
                <tr>
                  <th className="text-left p-2">N° Fact.</th>
                  <th className="text-left p-2">Cliente</th>
                  <th className="text-left p-2">Estado</th>
                </tr>
              </thead>
              <tbody>
                {pedidos.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="p-2">{p.id}</td>
                    <td className="p-2">{p.cliente}</td>
                    <td className="p-2">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          p.estado === "Pagado"
                            ? "bg-green-100 text-green-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {p.estado}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PRODUCTOS MÁS VENDIDOS */}
        <div className="bg-white rounded-2xl shadow border border-yellow-400">
          <div className="bg-yellow-400 text-black px-4 py-2 rounded-t-2xl font-semibold">
            Productos más vendidos
          </div>

          <div className="overflow-x-auto p-4">
            <table className="w-full text-sm">
              <thead className="text-gray-500">
                <tr>
                  <th className="p-2 text-left">ID</th>
                  <th className="p-2 text-left">Producto</th>
                  <th className="p-2 text-left">Salida</th>
                  <th className="p-2 text-left">Stock</th>
                  <th className="p-2 text-left">Cliente</th>
                  <th className="p-2 text-left">Teléfono</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((prod) => (
                  <tr key={prod.id} className="border-t">
                    <td className="p-2">{prod.id}</td>
                    <td className="p-2">{prod.nombre}</td>
                    <td className="p-2">{prod.salida}</td>
                    <td className="p-2">{prod.stock}</td>
                    <td className="p-2">{prod.cliente}</td>
                    <td className="p-2">{prod.telefono}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}