import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../redux/uiSlice';

export default function NotificationToast() {
  const toast = useSelector(state => state.ui);
  const dispatch = useDispatch();
  useEffect(() => {
    if (!toast.visible) return;
    const timer = setTimeout(() => dispatch(hideToast()), 3000);
    return () => clearTimeout(timer);
  }, [toast, dispatch]);
  return toast.visible && <div className="toast" role="status">{toast.message}</div>;
}
