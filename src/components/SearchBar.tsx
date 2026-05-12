type Props = {
  placeholder?: string
  onSearch: (value: string) => void
  initial?: string
}

import { useState } from 'react'

export const SearchBar = ({ placeholder, onSearch, initial = '' }: Props) => {
  const [value, setValue] = useState(initial)

  return (
    <div className="search">
      <input
        value={value}
        type="search"
        placeholder={placeholder ?? 'Buscar por peça, código ou veículo'}
        onChange={(e) => {
          setValue(e.target.value)
          onSearch(e.target.value)
        }}
      />
      <button className="btn btn-primary" onClick={() => onSearch(value)}>
        Buscar
      </button>
    </div>
  )
}
