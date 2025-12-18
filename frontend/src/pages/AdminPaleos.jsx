import React, { useEffect, useState } from "react";
import {
  listPaleos,
  createPaleo,
  updatePaleo,
  deletePaleo,
} from "../api/dinosApi";

const AdminPaleos = () => {
  const [paleos, setPaleos] = useState([]);
  const [form, setForm] = useState({ name: "", country: "", specialty: "" });
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState(null);

  const fetchPaleos = async () => {
    try {
      const res = await listPaleos();
      setPaleos(res.data);
    } catch (err) {
      console.error(err);
      setMsg("Error cargando paleontólogos");
    }
  };

  useEffect(() => {
    fetchPaleos();
  }, []);

  const resetForm = () => {
    setForm({ name: "", country: "", specialty: "" });
    setEditingId(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);

    if (!form.name.trim()) {
      setMsg("El nombre es obligatorio");
      return;
    }

    try {
      if (editingId) {
        await updatePaleo(editingId, form);
        setMsg("Paleontólogo actualizado ✅");
      } else {
        await createPaleo(form);
        setMsg("Paleontólogo creado ✅");
      }

      resetForm();
      fetchPaleos();
    } catch (err) {
      console.error(err);
      setMsg(err?.response?.data?.message || "Error guardando");
    }
  };

  const startEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name || "",
      country: p.country || "",
      specialty: p.specialty || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("¿Eliminar paleontólogo?");
    if (!ok) return;

    try {
      await deletePaleo(id);
      setMsg("Paleontólogo eliminado 🗑️");
      fetchPaleos();
    } catch (err) {
      console.error(err);
      setMsg("Error eliminando");
    }
  };

  return (
    <div className="container">
      <h3 className="text-center mb-4">🧑‍🔬 Admin Paleontólogos (ABM)</h3>

      {msg && <div className="alert alert-info text-center">{msg}</div>}

      <div className="card p-3 mb-4 shadow-sm">
        <h5 className="mb-3">
          {editingId ? "Editar paleontólogo" : "Crear paleontólogo"}
        </h5>

        <form onSubmit={submit}>
          <div className="row g-2">
            <div className="col-md-4">
              <label className="fw-bold">Nombre *</label>
              <input
                className="form-control"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ej: Moria Casandrosaurus"
              />
            </div>

            <div className="col-md-4">
              <label className="fw-bold">País</label>
              <input
                className="form-control"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                placeholder="Ej: Argentina"
              />
            </div>

            <div className="col-md-4">
              <label className="fw-bold">Especialidad</label>
              <input
                className="form-control"
                value={form.specialty}
                onChange={(e) =>
                  setForm({ ...form, specialty: e.target.value })
                }
                placeholder="Ej: Cretácico"
              />
            </div>
          </div>

          <div className="d-flex gap-2 mt-3">
            <button className="btn btn-success">
              {editingId ? "Guardar cambios" : "Crear"}
            </button>

            {editingId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card p-3 shadow-sm">
        <h5 className="mb-3">Listado</h5>

        {paleos.length === 0 ? (
          <p className="text-muted">No hay paleontólogos cargados.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>País</th>
                  <th>Especialidad</th>
                  <th style={{ width: 220 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {paleos.map((p) => (
                  <tr key={p._id}>
                    <td>{p.name}</td>
                    <td>{p.country || "-"}</td>
                    <td>{p.specialty || "-"}</td>
                    <td className="d-flex gap-2">
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => startEdit(p)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(p._id)}
                      >
                        Borrar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPaleos;
