import React from 'react';

const ItemCard = ({ item, onAgregarAlPedido }) => (
  <div className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
    {item.imagenUrl && (
      <img src={item.imagenUrl} alt={item.nombre} className="h-[100px] w-full object-cover" />
    )}
    <div className="flex flex-1 flex-col p-3">
      <h3 className="mb-1 text-center text-sm font-semibold">{item.nombre}</h3>
      <div className="mb-1 text-center text-sm"><strong>{typeof item.precio === 'number' ? `$${item.precio.toFixed(2)}` : 'Precio no disponible'}</strong></div>
      {typeof item.stock === 'number' && (
        <div className="mb-2 text-center text-xs">
          <span className={`${item.stock > 0 ? 'text-zinc-500' : 'text-red-600'}`}>Stock: {item.stock}</span>
        </div>
      )}
      <button
        className={`mt-auto inline-flex items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold transition ${item.stock > 0 ? 'bg-brand text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand' : 'bg-zinc-200 text-zinc-500 cursor-not-allowed'}`}
        onClick={onAgregarAlPedido}
        disabled={item.stock <= 0}
      >
        {item.stock > 0 ? 'Añadir al pedido' : 'Sin stock'}
      </button>
    </div>
  </div>
);

export default ItemCard;
