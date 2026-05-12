import { useMemo } from "react";
import { vehicles } from "../mock/vehicles";
import type { VehicleType } from "../types";

type Props = {
  selectedType: VehicleType | "";
  selectedBrand: string;
  selectedModel: string;
  selectedYear: number | "";
  onChange: (payload: {
    type?: VehicleType | "";
    brand?: string;
    model?: string;
    year?: number | "";
  }) => void;
};

export const VehicleFilter = ({
  selectedType,
  selectedBrand,
  selectedModel,
  selectedYear,
  onChange,
}: Props) => {
  const brands = useMemo(
    () =>
      [
        ...new Set(
          vehicles
            .filter((v) => (!selectedType ? true : v.type === selectedType))
            .map((v) => v.brand),
        ),
      ].sort(),
    [selectedType],
  );

  const models = useMemo(
    () =>
      [
        ...new Set(
          vehicles
            .filter(
              (v) =>
                (!selectedType ? true : v.type === selectedType) &&
                (!selectedBrand || v.brand === selectedBrand),
            )
            .map((v) => v.model),
        ),
      ].sort(),
    [selectedBrand, selectedType],
  );

  const years = useMemo(
    () =>
      [
        ...new Set(
          vehicles
            .filter((v) => (!selectedModel ? true : v.model === selectedModel))
            .map((v) => v.year),
        ),
      ].sort((a, b) => b - a),
    [selectedModel],
  );

  return (
    <div className="vehicle-filter card">
      <div className="vehicle-filter__header">
        <div>
          <p className="muted">Filtro por veículo</p>
          <h3>Selecione tipo, marca, modelo e ano</h3>
        </div>
      </div>
      <div className="vehicle-filter__grid">
        <div>
          <label>Tipo</label>
          <select
            value={selectedType}
            onChange={(e) =>
              onChange({ type: (e.target.value as VehicleType) || "" })
            }
            aria-label="Tipo do veículo"
          >
            <option value="">Todos</option>
            <option value="carro">Carro</option>
            <option value="moto">Moto</option>
          </select>
        </div>
        <div>
          <label>Marca</label>
          <select
            value={selectedBrand}
            onChange={(e) => onChange({ brand: e.target.value })}
          >
            <option value="">Todas</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Modelo</label>
          <select
            value={selectedModel}
            onChange={(e) => onChange({ model: e.target.value })}
          >
            <option value="">Todos</option>
            {models.map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Ano</label>
          <select
            value={selectedYear}
            onChange={(e) =>
              onChange({ year: e.target.value ? Number(e.target.value) : "" })
            }
          >
            <option value="">Todos</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
