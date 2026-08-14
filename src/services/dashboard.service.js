import { dashboardRepository } from "../repositories/index.js";

import {
  queryMapper,
  commentMapper,
} from "../mappers/index.js";

const { toQueryListResponse } = queryMapper;
const { toCommentListResponse } = commentMapper;

/* Dashboard Statistics */
const getDashboardStats = async () => {
  return await dashboardRepository.getDashboardStats();
};

/* Recent Queries */
const getRecentQueries = async () => {
  const queries = await dashboardRepository.getRecentQueries();

  return toQueryListResponse(queries);
};

/* Recent Comments */
const getRecentComments = async () => {
  const comments = await dashboardRepository.getRecentComments();

  return toCommentListResponse(comments);
};

/* Query Status Chart */
const getQueryStatus = async () => {
  return await dashboardRepository.getQueryStatus();
};

/* Priority Chart */
const getPrioritySummary = async () => {
  return await dashboardRepository.getPrioritySummary();
};

/* Monthly Trend Chart */
const getMonthlyTrends = async () => {
  const trends = await dashboardRepository.getMonthlyTrends();

  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  return trends.map((item) => ({
    month: months[item._id.month - 1],
    year: item._id.year,
    total: item.total,
  }));
};

export default {
  getDashboardStats,
  getRecentQueries,
  getRecentComments,
  getQueryStatus,
  getPrioritySummary,
  getMonthlyTrends,
};