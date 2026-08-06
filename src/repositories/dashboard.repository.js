const {
  User,
  Query,
  Category,
  Comment,
} = require("../models");

/* Dashboard Stats */
const getDashboardStats = async () => {
  const [
    totalUsers,
    activeUsers,
    inactiveUsers,

    totalQueries,
    openQueries,
    inProgressQueries,
    resolvedQueries,
    closedQueries,

    totalCategories,
    totalComments,
  ] = await Promise.all([
    User.countDocuments({ isDeleted: false }),

    User.countDocuments({
      isActive: true,
      isDeleted: false,
    }),

    User.countDocuments({
      isActive: false,
      isDeleted: false,
    }),

    Query.countDocuments(),

    Query.countDocuments({
      status: "OPEN",
    }),

    Query.countDocuments({
      status: "IN_PROGRESS",
    }),

    Query.countDocuments({
      status: "RESOLVED",
    }),

    Query.countDocuments({
      status: "CLOSED",
    }),

    Category.countDocuments(),

    Comment.countDocuments(),
  ]);

  return {
    users: {
      total: totalUsers,
      active: activeUsers,
      inactive: inactiveUsers,
    },

    queries: {
      total: totalQueries,
      open: openQueries,
      inProgress: inProgressQueries,
      resolved: resolvedQueries,
      closed: closedQueries,
    },

    categories: {
      total: totalCategories,
    },

    comments: {
      total: totalComments,
    },
  };
};

/* Recent Queries */
const getRecentQueries = async () => {
  return await Query.find()
    .populate("category", "name")
    .populate(
      "createdBy",
      "firstName lastName"
    )
    .sort({
      createdAt: -1,
    })
    .limit(5);
};

/* Recent Comments */
const getRecentComments = async () => {
  return await Comment.find()
    .populate(
      "createdBy",
      "firstName lastName"
    )
    .populate(
      "query",
      "ticketId title"
    )
    .sort({
      createdAt: -1,
    })
    .limit(5);
};

/* Query Status Summary */
const getQueryStatus = async () => {
  return await Query.aggregate([
    {
      $group: {
        _id: "$status",
        count: {
          $sum: 1,
        },
      },
    },
    {
      $project: {
        _id: 0,
        status: "$_id",
        count: 1,
      },
    },
  ]);
};

/* Priority Summary */
const getPrioritySummary =
  async () => {
    return await Query.aggregate([
      {
        $group: {
          _id: "$priority",
          count: {
            $sum: 1,
          },
        },
      },
      {
        $project: {
          _id: 0,
          priority: "$_id",
          count: 1,
        },
      },
    ]);
  };

/* Monthly Trends */
const getMonthlyTrends =
  async () => {
    return await Query.aggregate([
      {
        $group: {
          _id: {
            month: {
              $month: "$createdAt",
            },
            year: {
              $year: "$createdAt",
            },
          },

          total: {
            $sum: 1,
          },
        },
      },

      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);
  };

module.exports = {
  getDashboardStats,
  getRecentQueries,
  getRecentComments,
  getQueryStatus,
  getPrioritySummary,
  getMonthlyTrends,
};