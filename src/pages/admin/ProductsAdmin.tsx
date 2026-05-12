import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { products as seedProducts } from "../../mock/products";
import type { Product, VehicleType } from "../../types";
import { formatCurrency, stockLabel } from "../../utils/format";

const emptyProduct: Product = {
  id: "",
  name: "",
  code: "",
  price: 0,
  category: "",
  vehicleType: "carro",
  compatibleWith: [],
  stock: 0,
  status: "ativo",
  description: "",
  images: [
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
  ],
};

export const ProductsAdmin = () => {
  const [items, setItems] = useState<Product[]>(seedProducts);
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);

  const filtered = useMemo(
    () =>
      items.filter((p) =>
        `${p.name} ${p.code} ${p.category}`
          .toLowerCase()
          .includes(filter.trim().toLowerCase()),
      ),
    [filter, items],
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload: Product = {
      ...(editing ?? emptyProduct),
      id: editing?.id || `px-${Date.now()}`,
      name: String(form.get("name") ?? ""),
      code: String(form.get("code") ?? ""),
      price: Number(form.get("price") ?? 0),
      stock: Number(form.get("stock") ?? 0),
      category: String(form.get("category") ?? ""),
      vehicleType: (form.get("vehicleType") as VehicleType) ?? "carro",
      status: (form.get("status") as Product["status"]) ?? "ativo",
      description: editing?.description ?? "Produto criado via mock.",
      images: editing?.images ?? emptyProduct.images,
      compatibleWith: editing?.compatibleWith ?? [],
    };

    setItems((prev) => {
      const exists = prev.find((p) => p.id === payload.id);
      if (exists) {
        return prev.map((p) => (p.id === payload.id ? payload : p));
      }
      return [...prev, payload];
    });
    setEditing(null);
    e.currentTarget.reset();
  };

  const startEdit = (product: Product) => setEditing(product);
  const remove = (id: string) =>
    setItems((prev) => prev.filter((p) => p.id !== id));

  return (
    <div className="grid" style={{ gap: "1rem" }}>
      <div className="card">
        <div className="admin-card__header">
          <div>
            <p className="muted">Cadastro mock</p>
            <h3>{editing ? "Editar produto" : "Novo produto"}</h3>
          </div>
          {editing ? (
            <button
              className="btn btn-outline"
              onClick={() => setEditing(null)}
            >
              Limpar edição
            </button>
          ) : null}
        </div>
        <form className="product-form" onSubmit={handleSubmit}>
          <div>
            <label>Nome</label>
            <input
              name="name"
              defaultValue={editing?.name}
              placeholder="Ex.: Pastilha de freio"
              required
            />
          </div>
          <div>
            <label>Código</label>
            <input
              name="code"
              defaultValue={editing?.code}
              placeholder="OEM-0000"
              required
            />
          </div>
          <div>
            <label>Categoria</label>
            <input
              name="category"
              defaultValue={editing?.category}
              placeholder="freio, motor, elétrica"
              required
            />
          </div>
          <div>
            <label>Tipo</label>
            <select
              name="vehicleType"
              defaultValue={editing?.vehicleType ?? "carro"}
            >
              <option value="carro">Carro</option>
              <option value="moto">Moto</option>
            </select>
          </div>
          <div>
            <label>Preço</label>
            <input
              name="price"
              type="number"
              step="0.01"
              defaultValue={editing?.price}
            />
          </div>
          <div>
            <label>Estoque</label>
            <input name="stock" type="number" defaultValue={editing?.stock} />
          </div>
          <div>
            <label>Status</label>
            <select name="status" defaultValue={editing?.status ?? "ativo"}>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">
            {editing ? "Salvar alterações" : "Cadastrar"}
          </button>
        </form>
      </div>

      <div className="card">
        <div className="admin-card__header">
          <div>
            <p className="muted">Produtos mockados</p>
            <h3>Listagem</h3>
          </div>
          <input
            style={{ maxWidth: 320 }}
            placeholder="Filtrar por nome, código ou categoria"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
        <div className="table">
          <div className="table__head">
            <span>Produto</span>
            <span>Categoria</span>
            <span>Preço</span>
            <span>Estoque</span>
            <span>Status</span>
            <span />
          </div>
          {filtered.map((p) => {
            const stock = stockLabel(p.stock);
            return (
              <div key={p.id} className="table__row">
                <span>
                  <strong>{p.name}</strong>
                  <p className="muted">{p.code}</p>
                </span>
                <span>{p.category}</span>
                <span>{formatCurrency(p.price)}</span>
                <span>
                  {p.stock}{" "}
                  <span
                    className={`badge badge-${stock.tone}`}
                    style={{ marginLeft: 4 }}
                  >
                    {stock.label}
                  </span>
                </span>
                <span>{p.status === "ativo" ? "Ativo" : "Inativo"}</span>
                <span className="table__actions">
                  <button
                    className="btn btn-outline"
                    onClick={() => startEdit(p)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={() => remove(p.id)}
                  >
                    Excluir
                  </button>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
