"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function TablaTrabajadores() {

  const [trabajadores, setTrabajadores] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEmpleados = async () => {

    const { data, error } = await supabase
      .from("trabajadores")
      .select("*");

    console.log(data)

    if (error) {
      console.log("error", error);
      setLoading(false);
      return;
    }

    setTrabajadores(data);

    setLoading(false);
  };

  useEffect(() => {
    fetchEmpleados();
    console.log(trabajadores)
  }, []);

  if (loading) {
    return <p>Cargando...</p>;
  }

  return (
    <div className=" bg-gray-200 min-h-screen text-black p-11">
      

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
              {trabajadores.map(t => (
                <tr key={t.id} className="text-center border">

                  <td className="px-4 y-2">
                    <input
                      type="checkbox"
                      onChange={() => toggleSeleccion(t.id)}
                    />
                  </td>

                  <td className="px-4 py-2 whitespace-nowrap">{t.id}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{t.documento}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{t.nombre} {t.apellido}</td>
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
    </div>
  );
}