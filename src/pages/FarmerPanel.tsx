import { useState } from 'react';
import { useStore } from '../store';
import { calculatePriceDetailed, formatCurrency } from '../utils/pricing';
import { Wallet, TrendingUp, PackagePlus, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function FarmerPanel() {
  const { farmerWallet, withdrawFunds, addProduct, products } = useStore();
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [showProductForm, setShowProductForm] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [pName, setPName] = useState('');
  const [pBasePrice, setPBasePrice] = useState('');
  const [pVolume, setPVolume] = useState('100');
  const [pUnit, setPUnit] = useState('کیلوگرم');

  // Preview Price
  const baseVal = Number(pBasePrice) || 0;
  const pricingPreview = calculatePriceDetailed(baseVal);

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(withdrawAmount);
    if (amount > 0) {
      const success = withdrawFunds(amount);
      if (success) {
        setSuccessMsg(`درخواست برداشت ${formatCurrency(amount)} ثبت شد.`);
        setWithdrawAmount('');
        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        alert('موجودی کافی نیست');
      }
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName || baseVal <= 0) return;

    addProduct({
      farmerId: 'f_current', // Current logged in mock farmer
      farmerName: 'کشاورز مهمان',
      name: pName,
      basePrice: baseVal,
      finalPrice: pricingPreview.finalPrice,
      unit: pUnit,
      stock: Number(pVolume),
      image: 'https://images.unsplash.com/photo-1596131464478-f7b56d354b50?auto=format&fit=crop&q=80&w=400' // Generic fruits/veg
    });

    setSuccessMsg('محصول جدید با موفقیت به بازار اضافه شد.');
    setShowProductForm(false);
    setPName('');
    setPBasePrice('');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Marketing rules mock
  const totalMyProducts = products.filter(p => p.farmerId === 'f_current' || p.farmerName === 'علی محمدی').length;

  return (
    <div className="pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800">داشبورد کشاورزان</h1>
          <p className="text-slate-500 mt-2 font-medium">مدیریت محصولات، درآمد و بازاریابی</p>
        </div>
        <button 
          onClick={() => setShowProductForm(!showProductForm)}
          className="bg-primary-600 text-white px-5 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-primary-700 transition"
        >
          <PackagePlus size={20} />
          {showProductForm ? 'انصراف' : 'ثبت محصول جدید'}
        </button>
      </div>

      {successMsg && (
        <div className="mb-8 p-4 bg-green-50 border border-green-200 text-green-800 rounded-2xl flex items-center gap-2 font-bold animate-pulse">
          <CheckCircle2 /> {successMsg}
        </div>
      )}

      {showProductForm && (
        <div className="mb-12 bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100 flex flex-col lg:flex-row gap-12">
          
          {/* Add Product Form */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-b border-slate-100 pb-4">
              معرفی محصول برای فروش
            </h2>
            <form onSubmit={handleAddProduct} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">نام محصول (میوه، سبزیجات، و ...)</label>
                <input required type="text" value={pName} onChange={e => setPName(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:outline-none" placeholder="مثلا: سیب گلاب" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">حجم/وزن موجود</label>
                  <input required type="number" value={pVolume} onChange={e => setPVolume(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">واحد</label>
                  <select value={pUnit} onChange={e => setPUnit(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:outline-none">
                    <option value="کیلوگرم">کیلوگرم</option>
                    <option value="بسته">بسته</option>
                    <option value="گرم">گرم</option>
                    <option value="جعبه">جعبه</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">قیمت پایه (تومان)</label>
                <p className="text-xs text-slate-500 mb-2">این مبلغی است که شما پیش‌بینی می‌کنید. سیستم به طور خودکار سود و مالیات را روی آن محاسبه می‌کند.</p>
                <input required type="number" value={pBasePrice} onChange={e => setPBasePrice(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:outline-none text-left" dir="ltr" placeholder="50000" />
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-full hover:bg-slate-800 transition shadow-md">
                  ثبت در بازار
                </button>
              </div>
            </form>
          </div>

          {/* Pricing Preview Side */}
          <div className="w-full lg:w-1/3 bg-slate-50 rounded-2xl p-6 border border-slate-200 h-fit">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2"><TrendingUp className="text-primary-500" /> ساختار قیمت‌گذاری خودکار</h3>
            
            <div className="space-y-4">
              <PricingRow label="قیمت پایه (درخواستی شما)" value={pricingPreview.basePrice} />
              <PricingRow label="سود کشاورز (۱۲٪ اضافی)" value={pricingPreview.farmerProfit} highlight className="text-primary-700 bg-primary-50 p-2 rounded-lg -mx-2" />
              <PricingRow label="مالیات دولت (۱۲٪)" value={pricingPreview.tax} />
              <PricingRow label="سود پلتفرم (۱۵٪)" value={pricingPreview.platformProfit} />
              
              <div className="border-t border-slate-300 pt-4 mt-6">
                <div className="flex justify-between items-center bg-slate-900 text-white p-4 rounded-xl shadow-lg">
                  <span className="font-medium text-sm">قیمت فروش برای مشتری:</span>
                  <span className="font-black text-xl">{formatCurrency(pricingPreview.finalPrice)}</span>
                </div>
                <p className="text-xs text-slate-500 text-center mt-3">
                  شما در هر فروش مبلغ <span className="font-bold text-primary-600">{formatCurrency(pricingPreview.basePrice + pricingPreview.farmerProfit)}</span> دریافت خواهید کرد.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats and Wallet */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Wallet Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-xl lg:col-span-2">
          <div className="bg-dotted absolute inset-0 opacity-20"></div>
          <div className="relative z-10 flex flex-col h-full justify-between gap-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-md">
                <Wallet size={16} /> <span className="text-sm font-medium">موجودی کیف پول</span>
              </div>
              <span className="text-white/60 text-sm">IRR (ریال / تومان)</span>
            </div>
            
            <div className="text-4xl md:text-5xl font-black tracking-tight font-mono">
              {formatCurrency(farmerWallet)}
            </div>

            <form onSubmit={handleWithdraw} className="flex items-center gap-3 bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-sm mt-4">
              <input 
                type="number" 
                value={withdrawAmount}
                onChange={e => setWithdrawAmount(e.target.value)}
                placeholder="مبلغ برداشت (تومان)" 
                className="bg-transparent border-none text-white focus:outline-none flex-grow placeholder-white/40 px-2"
                dir="ltr"
              />
              <button disabled={!withdrawAmount || Number(withdrawAmount) <= 0} type="submit" className="bg-primary-500 hover:bg-primary-400 text-slate-900 font-bold px-6 py-2.5 rounded-xl transition-colors disabled:opacity-50 text-sm">
                درخواست واریز
              </button>
            </form>
          </div>
        </div>

        {/* Marketing Policies */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-8 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <AlertCircle className="text-amber-500" />
              سیاست‌های بازاریابی
            </h3>
            <ul className="space-y-4 text-sm text-slate-600">
              <li className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                <span>محصولات با عکس‌های باکیفیت و طبیعی، <strong>۸۰٪ شانس فروش بیشتر</strong> دارند.</span>
              </li>
              <li className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                <span>شما <strong>{totalMyProducts} محصول</strong> فعال در پلتفرم دارید.</span>
              </li>
              <li className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                <span>کد تخفیف فصلی در حال حاضر برای محصولات شما اعمال <strong>نمی‌شود</strong>.</span>
              </li>
            </ul>
          </div>
          <button className="w-full mt-6 py-2.5 border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition text-sm">
            مشاهده گزارش کامل فروش
          </button>
        </div>

      </div>
    </div>
  );
}

function PricingRow({ label, value, highlight, className = '' }: { label: string, value: number, highlight?: boolean, className?: string }) {
  return (
    <div className={`flex justify-between items-center text-sm ${className}`}>
      <span className={highlight ? 'font-bold' : 'text-slate-600'}>{label}</span>
      <span className={`font-mono ${highlight ? 'font-bold text-primary-700' : 'text-slate-900 font-medium'}`}>
        {formatCurrency(value)}
      </span>
    </div>
  );
}
