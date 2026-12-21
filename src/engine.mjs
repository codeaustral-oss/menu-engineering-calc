// Kasavana & Smith Menu Engineering Matrix + Delivery Commission Profit Engine (MIT)
// Stars: High Margin, High Popularity | Plowhorses: Low Margin, High Popularity
// Puzzles: High Margin, Low Popularity | Dogs: Low Margin, Low Popularity

export function analyzeMenu(items = [], { deliveryFeePct = 28, packagingCost = 1.25 } = {}) {
  const clean = items
    .map(it => {
      const name = String(it.name || 'Untitled Dish').trim();
      const category = String(it.category || 'Main').trim();
      const price = Math.max(0.01, Number(it.price) || 0);
      const foodCost = Math.max(0, Number(it.foodCost) || 0);
      const unitsSold = Math.max(0, Math.round(Number(it.unitsSold) || 0));
      const cm = price - foodCost;
      const foodCostPct = (foodCost / price) * 100;
      const revenue = price * unitsSold;
      const totalFoodCost = foodCost * unitsSold;
      const totalProfit = cm * unitsSold;
      const deliveryNetMargin = price * (1 - deliveryFeePct / 100) - foodCost - packagingCost;
      const deliveryMarkupNeeded = deliveryFeePct >= 100
        ? null
        : ((foodCost + packagingCost + cm) / (1 - deliveryFeePct / 100)) - price;
      return {
        name, category, price, foodCost, unitsSold,
        contributionMargin: round2(cm),
        foodCostPct: round2(foodCostPct),
        revenue: round2(revenue),
        totalFoodCost: round2(totalFoodCost),
        totalProfit: round2(totalProfit),
        deliveryNetMargin: round2(deliveryNetMargin),
        deliveryMarkupPrice: deliveryMarkupNeeded === null ? null : round2(price + Math.max(0, deliveryMarkupNeeded)),
      };
    })
    .filter(x => x.price > 0);

  const totalUnits = clean.reduce((s, x) => s + x.unitsSold, 0);
  const totalRevenue = clean.reduce((s, x) => s + x.revenue, 0);
  const totalFoodCost = clean.reduce((s, x) => s + x.totalFoodCost, 0);
  const totalProfit = clean.reduce((s, x) => s + x.totalProfit, 0);

  const avgContributionMargin = totalUnits > 0 ? totalProfit / totalUnits : 0;
  // Standard Kasavana & Smith popularity benchmark = 70% of average mix (1 / N * 0.7)
  const popularityBenchmarkPct = clean.length > 0 ? (100 / clean.length) * 0.7 : 0;

  const classified = clean.map(item => {
    const mixPct = totalUnits > 0 ? (item.unitsSold / totalUnits) * 100 : 0;
    const highProfit = item.contributionMargin >= avgContributionMargin;
    const highPop = mixPct >= popularityBenchmarkPct;
    let quadrant = 'Dog';
    let action = 'Consider removing, re-costing, or replacing with a higher-margin special.';
    if (highProfit && highPop) {
      quadrant = 'Star';
      action = 'Protect recipe consistency, keep prominent menu placement, test small price lift.';
    } else if (!highProfit && highPop) {
      quadrant = 'Plowhorse';
      action = 'High demand, thin margin: raise price 5-10%, trim portion waste, or pair with high-margin sides.';
    } else if (highProfit && !highPop) {
      quadrant = 'Puzzle';
      action = 'Great margin, low volume: upgrade dish photography, move to top-right visual box, train servers to recommend.';
    }
    return { ...item, mixPct: round2(mixPct), highProfit, highPop, quadrant, action };
  });

  const counts = { Star: 0, Plowhorse: 0, Puzzle: 0, Dog: 0 };
  for (const c of classified) counts[c.quadrant]++;

  return {
    summary: {
      itemCount: classified.length,
      totalUnits,
      totalRevenue: round2(totalRevenue),
      totalFoodCost: round2(totalFoodCost),
      totalProfit: round2(totalProfit),
      blendedFoodCostPct: totalRevenue > 0 ? round2((totalFoodCost / totalRevenue) * 100) : 0,
      avgContributionMargin: round2(avgContributionMargin),
      popularityBenchmarkPct: round2(popularityBenchmarkPct),
      counts,
    },
    items: classified,
  };
}

function round2(n) { return Math.round(n * 100) / 100; }
