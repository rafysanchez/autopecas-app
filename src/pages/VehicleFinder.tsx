import { useMemo, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { vehicles } from "../mock/vehicles";
import { products } from "../mock/products";
import type { VehicleType } from "../types";

export const VehicleFinder = () => {
  const [type, setType] = useState<VehicleType | "">("carro");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState<number | "">("");

  const brands = useMemo(
    () =>
      [
        ...new Set(
          vehicles
            .filter((v) => (!type ? true : v.type === type))
            .map((v) => v.brand),
        ),
      ].sort((a, b) => a.localeCompare(b)),
    [type],
  );

  const models = useMemo(
    () => [
      ...new Set(
        vehicles
          .filter(
            (v) =>
              (!type ? true : v.type === type) &&
              (!brand ? true : v.brand === brand),
          )
          .map((v) => v.model),
      ),
    ],
    [brand, type],
  );

  const years = useMemo(
    () =>
      [
        ...new Set(
          vehicles
            .filter((v) => (!model ? true : v.model === model))
            .map((v) => v.year),
        ),
      ].sort((a, b) => b - a),
    [model],
  );

  const results = useMemo(() => {
    if (!type || !brand || !model || !year) return [];
    return products.filter((p) =>
      p.compatibleWith.some(
        (c) =>
          c.brand === brand &&
          c.model === model &&
          c.years.includes(Number(year)) &&
          p.vehicleType === type,
      ),
    );
  }, [brand, model, type, year]);

  return (
    <div className="container section">
      <div className="section__header">
        <div>
          <p className="muted">Busca guiada</p>
          <h2>Filtre por veículo</h2>
          <p className="muted">
            Selecione tipo, marca, modelo e ano para encontrar peças
            compatíveis.
          </p>
        </div>
      </div>

      <div className="vehicle-flow card">
        <div>
          <label>Tipo</label>
          <div className="pill-group">
            <button
              className={type === "carro" ? "pill active" : "pill"}
              onClick={() => setType("carro")}
            >
              Carro
            </button>
            <button
              className={type === "moto" ? "pill active" : "pill"}
              onClick={() => setType("moto")}
            >
              Moto
            </button>
          </div>
        </div>
        <div className="grid vehicle-flow__grid">
          <div>
            <label>Marca</label>
            <select value={brand} onChange={(e) => setBrand(e.target.value)}>
              <option value="">Selecione</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>Modelo</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              disabled={!brand}
            >
              <option value="">Selecione</option>
              {models.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>Ano</label>
            <select
              value={year}
              onChange={(e) =>
                setYear(e.target.value ? Number(e.target.value) : "")
              }
              disabled={!model}
            >
              <option value="">Selecione</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section__header">
          <h3>Peças compatíveis</h3>
          <p className="muted">{results.length} resultados</p>
        </div>
        <div className="grid product-grid">
          {results.length ? (
            results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>Selecione marca, modelo e ano para listar peças.</p>
          )}
        </div>
      </div>
    </div>
  );
};
