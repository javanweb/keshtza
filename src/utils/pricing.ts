/**
 * Calculates pricing structure based on base price.
 * 
 * Rules:
 * - Farmer Profit: 12%
 * - Government Tax: 12%
 * - Platform Profit: 15%
 * 
 * Final Price = Base Price + 12% + 12% + 15% = Base Price * 1.39
 */

export const calculatePriceDetailed = (basePrice: number) => {
  const farmerProfit = basePrice * 0.12;
  const tax = basePrice * 0.12;
  const platformProfit = basePrice * 0.15;
  const finalPrice = basePrice + farmerProfit + tax + platformProfit;

  return {
    basePrice,
    farmerProfit,
    tax,
    platformProfit,
    finalPrice
  };
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
};
