import { useStore } from '../store';
import { formatCurrency } from '../utils/pricing';
import { ShoppingCart, Plus, Leaf } from 'lucide-react';

export default function Home() {
  const products = useStore(state => state.products);
  const addToCart = useStore(state => state.addToCart);

  return (
    <div>
      {/* Hero Section - Matching the uploaded design theme */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image - Nature/Green hills theme */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-slate-900/30"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center text-white mt-12 md:mt-20">
          
          <div className="flex flex-col items-start gap-6 order-2 md:order-1">
            <div className="bg-slate-900/60 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-2xl max-w-sm w-full bg-dotted">
              <h3 className="text-xl font-bold mb-4 text-center">ورود به پنل اختصاصی کشاورزان</h3>
              <button 
                onClick={() => window.location.href = '/farmer'}
                className="w-full bg-white text-slate-900 font-bold py-3 rounded-full hover:bg-slate-100 transition-colors"
              >
                شروع فروش مستقیم
              </button>
            </div>
            
            {/* Some decorative stats inspired by the bottom of the design */}
            <div className="hidden md:flex gap-8 text-sm mt-8 opacity-80 border-t border-white/20 pt-8 w-full">
              <div>حذف واسطه‌های بازار</div>
              <div>|</div>
              <div>تضمین سلامت محصول</div>
              <div>|</div>
              <div>حمایت مستقیم از کشاورز</div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-4 drop-shadow-lg text-end">
              محصولات سبز برای
              <br />
              <span className="text-primary-300">پروژه‌های سبز شما</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto" id="products">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
            <Leaf className="text-primary-600" />
            تازه‌ترین محصولات کشاورزان
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group flex flex-col">
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-700 shadow-sm">
                  کشاورز: {product.farmerName}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{product.name}</h3>
                <div className="text-sm text-slate-500 mb-4 flex-grow">
                  هر {product.unit} شامل هزینه‌های جانبی و پلتفرم می‌باشد.
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-lg font-black text-primary-700">{formatCurrency(product.finalPrice)}</span>
                    <span className="text-xs text-slate-400">قیمت به ازای هر {product.unit}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(product, 1)}
                    className="p-3 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-colors shadow-md"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
