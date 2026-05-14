import { useState } from 'react';
import { useStore } from '../store';
import { formatCurrency } from '../utils/pricing';
import { MapPin, Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, addToCart, placeOrder } = useStore();
  const [address, setAddress] = useState('');
  const [showMapModal, setShowMapModal] = useState(false);
  const [locationSelected, setLocationSelected] = useState(false);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.product.finalPrice * item.quantity, 0);

  const handleCheckout = () => {
    if (!locationSelected || !address.trim()) {
      alert('لطفاً آدرس و موقعیت مکانی خود را تعیین کنید.');
      return;
    }
    placeOrder(address);
    alert('سفارش شما با موفقیت ثبت شد!');
    navigate('/');
  };

  return (
    <div className="pt-24 pb-8 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-3xl font-black mb-8 text-slate-800">سبد خرید شما</h1>

      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-slate-400 mb-4 text-6xl flex justify-center">🛒</div>
          <h2 className="text-xl font-bold text-slate-600 mb-4">سبد خرید شما خالی است</h2>
          <button 
            onClick={() => navigate('/market')}
            className="bg-primary-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-primary-700 transition"
          >
            مشاهده محصولات
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.product.id} className="flex p-4 bg-white rounded-2xl border border-slate-100 shadow-sm gap-4 items-center">
                <img src={item.product.image} alt={item.product.name} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-800 text-lg">{item.product.name}</h3>
                  <p className="text-sm text-slate-500 mb-2">کشاورز: {item.product.farmerName}</p>
                  <p className="font-bold text-primary-700">{formatCurrency(item.product.finalPrice)}</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-full">
                    <button 
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm text-slate-600"
                      onClick={() => {
                        if (item.quantity > 1) {
                          addToCart(item.product, -1);
                        } else {
                          removeFromCart(item.product.id);
                        }
                      }}
                    >
                      <Minus size={16} />
                    </button>
                    <span className="font-medium text-slate-800 min-w-[20px] text-center">
                      {item.quantity} {item.product.unit}
                    </span>
                    <button 
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm text-slate-600"
                      onClick={() => addToCart(item.product, 1)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-red-400 hover:text-red-500 text-sm flex items-center gap-1 p-1"
                  >
                    <Trash2 size={16} /> <span className="hidden sm:inline">حذف</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-fit space-y-6">
            <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-4">خلاصه سفارش</h3>
            
            <div className="flex justify-between items-center text-slate-600 font-medium">
              <span>مبلغ کل:</span>
              <span className="text-slate-900">{formatCurrency(total)}</span>
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-100">
              <label className="block text-sm font-bold text-slate-700">آدرس تحویل آفلاین</label>
              <textarea 
                className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-primary-500 focus:outline-none min-h-[80px]"
                placeholder="آدرس دقیق خود را وارد کنید..."
                value={address}
                onChange={e => setAddress(e.target.value)}
              />
              <button 
                className={`w-full py-2.5 rounded-xl border-2 flex items-center justify-center gap-2 font-medium transition-colors ${
                  locationSelected ? 'border-primary-500 text-primary-600 bg-primary-50' : 'border-slate-200 text-slate-500 hover:border-primary-300 hover:text-primary-500'
                }`}
                onClick={() => setShowMapModal(true)}
              >
                <MapPin size={20} />
                {locationSelected ? 'موقعیت مکانی ثبت شد (تغییر روی نقشه)' : 'انتخاب موقعیت روی نقشه آفلاین'}
              </button>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-slate-900 text-white rounded-full py-4 font-bold text-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              پرداخت و ثبت سفارش
              <ArrowLeft size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Mock Map Modal */}
      {showMapModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">انتخاب موقعیت مکانی</h3>
              <button onClick={() => setShowMapModal(false)} className="text-slate-400 hover:text-slate-600 font-bold p-2">✕</button>
            </div>
            
            {/* Fake Map UI */}
            <div className="h-[300px] bg-sky-100 relative overflow-hidden flex items-center justify-center">
               <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
               {/* Map marker */}
               <MapPin size={48} className="text-red-500 absolute drop-shadow-md z-10" />
               <div className="bg-white/80 backdrop-blur top-4 right-4 absolute p-2 rounded-lg text-xs font-bold text-slate-600 shadow-sm border border-white">نقشه آفلاین</div>
            </div>

            <div className="p-6">
              <p className="text-sm text-slate-500 mb-4 text-center">موقعیت دقیق خود را روی نقشه مشخص کنید تا کشاورز محصول را مستقیماً به دست شما برساند.</p>
              <button 
                onClick={() => { setLocationSelected(true); setShowMapModal(false); }}
                className="w-full bg-primary-600 text-white py-3 rounded-full font-bold hover:bg-primary-700 transition"
              >
                تایید موقعیت
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
