// بيانات عامة ثابتة يقرأها الفرونت (مصدر واحد للتصنيفات والمدن وطرق الدفع)
const router = require("express").Router();
const {
  CURRENCY,
  CURRENCY_CODE,
  CATEGORIES,
  CITIES,
  PAYMENT_METHODS,
  PLATFORM_FEE_PERCENT,
  DAILY_OFFERS_LIMIT,
  DISPUTE_WINDOW_DAYS,
} = require("../config/locale");

router.get("/api/categories", (req, res) => {
  res.json({ categories: Object.entries(CATEGORIES).map(([key, label]) => ({ key, label })) });
});

router.get("/api/config", (req, res) => {
  res.json({
    currency: CURRENCY,
    currencyCode: CURRENCY_CODE,
    categories: CATEGORIES,
    cities: CITIES,
    paymentMethods: PAYMENT_METHODS,
    platformFeePercent: PLATFORM_FEE_PERCENT,
    dailyOffersLimit: DAILY_OFFERS_LIMIT,
    disputeWindowDays: DISPUTE_WINDOW_DAYS,
  });
});

module.exports = router;
