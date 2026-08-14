import { HTTP_STATUS, MESSAGE } from "../constants/index.js";

import { asyncHandler } from "../utils/index.js";

import { sendResponse } from "../helpers/index.js";

import { dashboardService } from "../services/index.js";

/* Dashboard Statistics */
export const getDashboardStats = asyncHandler(async (req, res) => {
  const stats = await dashboardService.getDashboardStats();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    stats
  );
});

/* Recent Queries */
export const getRecentQueries = asyncHandler(async (req, res) => {
  const queries = await dashboardService.getRecentQueries();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    queries
  );
});

/* Recent Comments */
export const getRecentComments = asyncHandler(async (req, res) => {
  const comments = await dashboardService.getRecentComments();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    comments
  );
});

/* Query Status Summary */
export const getQueryStatus = asyncHandler(async (req, res) => {
  const status = await dashboardService.getQueryStatus();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    status
  );
});

/* Priority Summary */
export const getPrioritySummary = asyncHandler(async (req, res) => {
  const priority = await dashboardService.getPrioritySummary();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    priority
  );
});

/* Monthly Trends */
export const getMonthlyTrends = asyncHandler(async (req, res) => {
  const trends = await dashboardService.getMonthlyTrends();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    trends
  );
});