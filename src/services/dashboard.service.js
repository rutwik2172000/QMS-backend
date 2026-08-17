import { dashboardRepository } from "../repositories/index.js";

import {
  queryMapper,
  commentMapper,
} from "../mappers/index.js";

const { toQueryListResponse } = queryMapper;
const { toCommentListResponse } = commentMapper;

/* Dashboard Statistics */
export const getDashboardStats = async () => {
  return dashboardRepository.getDashboardStats();
};

/* Recent Queries */
export const getRecentQueries = async () => {
  const queries = await dashboardRepository.getRecentQueries();

  return toQueryListResponse(queries);
};

/* Recent Comments */
export const getRecentComments = async () => {
  const comments = await dashboardRepository.getRecentComments();

  return toCommentListResponse(comments);
};

/* Query Status Chart */
export const getQueryStatus = async () => {
  return dashboardRepository.getQueryStatus();
};

/* Priority Chart */
export const getPrioritySummary = async () => {
  return dashboardRepository.getPrioritySummary();
};

/* Monthly Trend Chart */
export const getMonthlyTrends = async () => {
  const trends = await dashboardRepository.getMonthlyTrends();

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return trends.map((item) => ({
    month: months[item._id.month - 1],
    year: item._id.year,
    total: item.total,
  }));
};