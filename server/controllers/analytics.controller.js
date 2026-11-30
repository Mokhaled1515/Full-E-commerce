
import AnalyticsEventModel from "../models/analyticsEvent.model.js";
import OrderModel from "../models/order.model.js";
import UserModel from "../models/user.models.js";

// تسجيل زيارة جديدة
export const trackPageViewController = async (req, res) => {
  try {
    const { visitorId, page } = req.body;

    if (
      typeof visitorId !== "string" ||
      visitorId.length < 8 ||
      visitorId.length > 100 ||
      typeof page !== "string" ||
      !page.trim() ||
      page.length > 300
    ) {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Invalid tracking data",
      });
    }

    await AnalyticsEventModel.create({
      visitorId,
      page: page.trim(),
      eventType: "page_view",
    });

    return res.status(201).json({
      success: true,
      error: false,
      message: "Visit tracked",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: true,
      message: error.message,
    });
  }
};

// جلب إحصائيات الموقع للأدمن
export const getWebsiteStatisticsController = async (req, res) => {
  try {
    const period = req.query.period || "7days";

    const now = new Date();
    const startDate = new Date(now);

    if (period === "today") {
      startDate.setHours(0, 0, 0, 0);
    } else if (period === "7days") {
      startDate.setDate(startDate.getDate() - 6);
      startDate.setHours(0, 0, 0, 0);
    } else if (period === "30days") {
      startDate.setDate(startDate.getDate() - 29);
      startDate.setHours(0, 0, 0, 0);
    } else if (period === "year") {
      startDate.setDate(startDate.getDate() - 364);
      startDate.setHours(0, 0, 0, 0);
    } else {
      return res.status(400).json({
        success: false,
        error: true,
        message: "Invalid period",
      });
    }

    const dateFilter = {
      createdAt: {
        $gte: startDate,
        $lte: now,
      },
    };

    const [events, orders, newCustomers] = await Promise.all([
      AnalyticsEventModel.find({
        ...dateFilter,
        eventType: "page_view",
      })
        .select("visitorId page createdAt")
        .lean(),

      OrderModel.find(dateFilter)
        .select(
          "orderId totalAmt itemTotalAmt quantity productId product_details payment_status createdAt"
        )
        .lean(),

      UserModel.countDocuments({
        createdAt: dateFilter.createdAt,
        role: "USER",
      }),
    ]);

    // عدد الزوار الفريدين
    const uniqueVisitors = new Set(
      events.map((event) => event.visitorId)
    ).size;

    // عدد مشاهدات الصفحات
    const pageViews = events.length;

    // تجميع سجلات المنتجات التابعة لنفس الطلب
    const orderGroups = new Map();

    orders.forEach((item) => {
      if (!orderGroups.has(item.orderId)) {
        orderGroups.set(item.orderId, {
          orderId: item.orderId,
          totalAmt: Number(item.totalAmt || 0),
          paymentStatus: item.payment_status,
          createdAt: item.createdAt,
        });
      }
    });

    const uniqueOrders = Array.from(orderGroups.values());

    // المدفوع إلكترونيًا فقط
    const paidOrders = uniqueOrders.filter(
      (order) =>
        String(order.paymentStatus).toLowerCase() === "paid"
    );

    // الدفع عند الاستلام
    const cashOnDeliveryOrders = uniqueOrders.filter(
      (order) =>
        String(order.paymentStatus).toUpperCase() ===
        "CASH ON DELIVERY"
    );

    const totalRevenue = paidOrders.reduce(
      (total, order) => total + order.totalAmt,
      0
    );

    const cashOnDeliveryValue = cashOnDeliveryOrders.reduce(
      (total, order) => total + order.totalAmt,
      0
    );

    // إجمالي الكميات المطلوبة
    const productsSold = orders.reduce(
      (total, item) => total + Number(item.quantity || 0),
      0
    );

    // أكثر المنتجات طلبًا
    const productsMap = new Map();

    orders.forEach((item) => {
      const productId = String(item.productId || item.product_details?.name);

      if (!productsMap.has(productId)) {
        productsMap.set(productId, {
          productId,
          name: item.product_details?.name || "Unknown",
          quantity: 0,
        });
      }

      productsMap.get(productId).quantity += Number(
        item.quantity || 0
      );
    });

    const topProducts = Array.from(productsMap.values())
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    // تجميع الزيارات والطلبات حسب اليوم
    const dailyStatistics = new Map();

    const getDayKey = (date) => {
      const d = new Date(date);
      return [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, "0"),
        String(d.getDate()).padStart(2, "0"),
      ].join("-");
    };

    const ensureDay = (date) => {
      const key = getDayKey(date);

      if (!dailyStatistics.has(key)) {
        dailyStatistics.set(key, {
          date: key,
          visitors: new Set(),
          pageViews: 0,
          orders: 0,
          revenue: 0,
        });
      }

      return dailyStatistics.get(key);
    };

    events.forEach((event) => {
      const day = ensureDay(event.createdAt);
      day.visitors.add(event.visitorId);
      day.pageViews += 1;
    });

    uniqueOrders.forEach((order) => {
      const day = ensureDay(order.createdAt);
      day.orders += 1;

      if (String(order.paymentStatus).toLowerCase() === "paid") {
        day.revenue += order.totalAmt;
      }
    });

    const chart = Array.from(dailyStatistics.values())
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((day) => ({
        date: day.date,
        visitors: day.visitors.size,
        pageViews: day.pageViews,
        orders: day.orders,
        revenue: day.revenue,
      }));

    return res.status(200).json({
      success: true,
      error: false,
      data: {
        period,

        overview: {
          uniqueVisitors,
          pageViews,
          totalOrders: uniqueOrders.length,
          paidOrders: paidOrders.length,
          cashOnDeliveryOrders: cashOnDeliveryOrders.length,
          totalRevenue,
          cashOnDeliveryValue,
          newCustomers,
          productsSold,
        },

        topProducts,
        chart,
      },
    });
  } catch (error) {
    console.error("Website statistics error:", error);

    return res.status(500).json({
      success: false,
      error: true,
      message: error.message,
    });
  }
};
