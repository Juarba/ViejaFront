import React from "react";
import ItemCard from "../itemCard/ItemCard";

const ListaComidas = ({ items = [], onAgregarAlPedido }) => {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {items.map((item) => (
        <ItemCard key={item.id || item.nombre} item={item} onAgregarAlPedido={() => onAgregarAlPedido?.(item)} />
      ))}
    </div>
  );
};

export default ListaComidas;
