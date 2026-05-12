import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductGrid } from "../components/ProductGrid";
import { SearchBar } from "../components/SearchBar";
import { VehicleFilter } from "../components/VehicleFilter";
import { products } from "../mock/products";
import type { VehicleType } from "../types";

type Props = { type: VehicleType; title: string };

export const ProductListing = ({ type, title }: Props) => {
  const [params] = useSearchParams();
  const defaultSearch = params.get("busca") ?? "";
  const [search, setSearch] = useState(defaultSearch);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState<number | "">("");

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return products.filter((p) => {
      if (p.vehicleType !== type) return false;
      const matchesTerm =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.code.toLowerCase().includes(term) ||
        p.internalCode?.toLowerCase().includes(term) ||
        p.compatibleWith.some((c) =>
          `${c.brand} ${c.model}`.toLowerCase().includes(term),
        );

      const matchesBrand =
        !brand || p.compatibleWith.some((c) => c.brand === brand);
      const matchesModel =
        !model || p.compatibleWith.some((c) => c.model === model);
      const matchesYear =
        !year || p.compatibleWith.some((c) => c.years.includes(Number(year)));
      return matchesTerm && matchesBrand && matchesModel && matchesYear;
    });
  }, [brand, model, search, type, year]);

  return (
    <div className="container section">
      <div className="section__header">
        <div>
          <p className="muted">Catálogo</p>
          <h2>{title}</h2>
          <p className="muted">Busque por código, peça ou veículo.</p>
        </div>
      </div>

      <div className="grid" style={{ gap: "1rem" }}>
        <SearchBar initial={defaultSearch} onSearch={setSearch} />
        <VehicleFilter
          selectedType={type}
          selectedBrand={brand}
          selectedModel={model}
          selectedYear={year}
          onChange={({ brand, model, year }) => {
            if (brand !== undefined) setBrand(brand);
            if (model !== undefined) setModel(model);
            if (year !== undefined) setYear(year);
          }}
        />
      </div>

      <ProductGrid products={filtered} />
    </div>
  );
};
