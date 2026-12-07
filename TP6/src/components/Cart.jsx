import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem, clearCart, applyPromoCode } from '../redux/cartSlice';
export default function Cart() {

  const dispatch = useDispatch();
  const { items, totalPrice, discountPercent } = useSelector(state => state.cart);
  const [code, setCode] = useState('');

  return (
    <section className="card">
      <h2>Mon panier</h2>
      {items.length === 0 && <p className="vide">Le panier est vide.</p>}

      {items.map((item) => (
        <div key={item.id} className="ligne">
          <span>{item.name} <span className="prix">x {item.quantity}</span></span>
          <span>

            <button onClick={() => dispatch(removeItem(item.id))}>-</button>
            <button onClick={() => dispatch(addItem(item))}>+</button>
          </span>
        </div>
      ))}

      <p className="total">Total : {totalPrice} DT</p>
      <form onSubmit={event => {
        event.preventDefault();
        dispatch(applyPromoCode(code));
      }}>
        <label>Code promo <input value={code} onChange={event => setCode(event.target.value)} /></label>
        <button>Appliquer</button>
      </form>
      {discountPercent > 0 && <p className="remise">Après remise de 20 % : {totalPrice * 0.8} DT</p>}
      <button onClick={() => dispatch(clearCart())}>Vider le panier</button>
    </section>
  );
}
