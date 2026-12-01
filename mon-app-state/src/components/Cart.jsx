import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeOne, clearCart } from '../redux/cartSlice';
export default function Cart() {

  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="card">
      <h2>Mon panier</h2>
      {items.length === 0 && <p className="vide">Le panier est vide.</p>}

      {items.map((item) => (
        <div key={item.id} className="ligne">
          <span>{item.name} <span className="prix">x {item.quantity}</span></span>
          <span>

            <button onClick={() => dispatch(removeOne(item.id))}>-</button>
            <button onClick={() => dispatch(addItem(item))}>+</button>
          </span>
        </div>
      ))}

      <p className="total">Total : {totalPrice} DT</p>
      <button onClick={() => dispatch(clearCart())}>Vider le panier</button>
    </section>
  );
}
