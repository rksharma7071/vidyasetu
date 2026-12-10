import SubscriptionPlan from "../models/subscription_plans.model.js";

export const getSubscriptionPlanAll = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page || 1));
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const [subscription_plans, total] = await Promise.all([
      SubscriptionPlan.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      SubscriptionPlan.countDocuments(),
    ]);

    return res.status(200).json({
      success: true,
      message: "Subscription Plan fetched successfully.",
      data: subscription_plans,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

export const createSubscriptionPlan = async (req, res) => {
  try {
    const { name, price } = req.body;

    if (!name || price === undefined || price === null) {
      return res
        .status(400)
        .json({ success: false, message: "Name and price are required." });
    }

    const existingPlan = await SubscriptionPlan.findOne({ name: name.trim() });

    if (existingPlan) {
      return res.status(409).json({
        success: false,
        message: "Subscription plan already exist.",
      });
    }

    const plan = await SubscriptionPlan.create({
      name: name.trim(),
      price,
    });

    return res.status(201).json({
      success: true,
      message: "Subscription plan created successfully.",
      data: plan,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create subscription plan.",
    });
  }
};
