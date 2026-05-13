"use client"
import { useState } from "react";
import { trabajadoresIniciales } from "@/data/trabajadores";
import Image from "next/image";

export default function TablaTrabajadores() {
  const [trabajadores, setTrabajadores] = useState(trabajadoresIniciales);
  const [seleccionados, setSeleccionados] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [editando, setEditando] = useState(null);

  const generarPDF = async () => {
    try {
      // 👇 evita SSR completamente
      if (typeof window === "undefined") return;

      const jsPDFModule = await import("jspdf");
      const autoTableModule = await import("jspdf-autotable");

      const jsPDF = jsPDFModule.default;
      const autoTable = autoTableModule.default;

      const doc = new jsPDF();

      autoTable(doc, {
        head: [["ID", "Numero Documento", "Nombre", "Teléfono", "Email", "Puesto"]],
        body: trabajadores.map(t => [
          t.id,
          t.documento,
          t.nombre,
          t.telefono,
          t.email,
          t.direccion
        ])
      });

      doc.save("trabajadores.pdf");

    } catch (error) {
      console.error("Error generando PDF:", error);
    }
  };



  // 🔍 BUSCADOR
  const filtrados = trabajadores.filter(t =>
    t.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  // ✅ CHECKBOX
  const toggleSeleccion = (id) => {
    setSeleccionados(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  // 🗑 ELIMINAR
  const eliminarSeleccionados = () => {
    setTrabajadores(prev =>
      prev.filter(t => !seleccionados.includes(t.id))
    );
    setSeleccionados([]);
  };

  // ✏ EDITAR
  const guardarEdicion = () => {
    setTrabajadores(prev =>
      prev.map(t => t.id === editando.id ? editando : t)
    );
    setEditando(null);
  };

  // 📄 PDF


  return (
    <div className=" bg-gray-200 min-h-screen text-black">

      <div className="p-3.5">
        <h1 className="text-2xl font-bold mb-6">Lista de Trabajadores</h1>

        {/* BOTONES */}
        <div className="flex justify-between mb-4">

          <div className="flex gap-4">
            <button className="btn">Nuevo</button>

            <button onClick={() => generarPDF()} className="btn">
              Imprimir
            </button>

            <div onClick={eliminarSeleccionados}>
              <Image
                src="/icono_papelera.png"
                alt="Logo"
                width={50}
                height={100}
                priority
              />
            </div>
          </div>

          {/* SEARCH */}
          <div className="">
            <input
              placeholder="Buscar..."
              className="input"
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

        </div>

        {/* TABLA */}
        <div className="w-full overflow-x-auto">
          <table className="min-w-full border border-gary-300">
            <thead className="bg-gray-300">
              <tr className="">
                <th></th>
                <th>ID</th>
                <th>N° Documento</th>
                <th>Nombre</th>
                <th>Fecha Nacimiento</th>
                <th>Nacionalidad</th>
                <th>Teléfono</th>
                <th>Email</th>
                <th>direccion</th>
                <th>Editar</th>
              </tr>
            </thead>

            <tbody>
              {filtrados.map(t => (
                <tr key={t.id} className="text-center border">

                  <td className="px-4 y-2">
                    <input
                      type="checkbox"
                      onChange={() => toggleSeleccion(t.id)}
                    />
                  </td>

                  <td className="px-4 py-2 whitespace-nowrap">{t.id}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{t.documento}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{t.nombre} {t.primerApellido} {t.segundoApellido}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{t.fechaNacimiento}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{t.nacionalidad}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{t.telefono}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{t.email}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{t.direccion} {t.calle} {t.piso} {t.puerta}</td>

                  <td>
                    <button onClick={() => setEditando(t)}>
                      ✏
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>


        {/* MODAL EDITAR */}
        {editando && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">

            <div className="bg-white p-6 rounded w-96 space-y-3">
              <h2 className="font-bold">Editar trabajador</h2>

              <input
                className="input"
                value={editando.nombre}
                onChange={(e) => setEditando({ ...editando, nombre: e.target.value })}
              />

              <input
                className="input"
                value={editando.telefono}
                onChange={(e) => setEditando({ ...editando, telefono: e.target.value })}
              />

              <input
                className="input"
                value={editando.email}
                onChange={(e) => setEditando({ ...editando, email: e.target.value })}
              />

              <input
                className="input"
                value={editando.puesto}
                onChange={(e) => setEditando({ ...editando, puesto: e.target.value })}
              />

              <div className="flex justify-end gap-2">
                <button onClick={() => setEditando(null)}>Cancelar</button>
                <button onClick={guardarEdicion} className="btn">
                  Guardar
                </button>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}