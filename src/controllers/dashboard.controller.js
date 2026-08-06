const { HTTP_STATUS, MESSAGE } = require("../constants");

const { asyncHandler } = require("../utils");

const { sendResponse } = require("../helpers");

const { dashboardService } = require("../services");

/* Dashboard Statistics */
const getDashboardStats = asyncHandler(async (req, res) => {
  const stats = await dashboardService.getDashboardStats();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    stats
  );
});

/* Recent Queries */
const getRecentQueries = asyncHandler(async (req, res) => {
  const queries =
    await dashboardService.getRecentQueries();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    queries
  );
});

/* Recent Comments */
const getRecentComments = asyncHandler(async (req, res) => {
  const comments =
    await dashboardService.getRecentComments();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    comments
  );
});

/* Query Status Summary */
const getQueryStatus = asyncHandler(async (req, res) => {
  const status =
    await dashboardService.getQueryStatus();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    status
  );
});

/* Priority Summary */
const getPrioritySummary = asyncHandler(async (req, res) => {
  const priority =
    await dashboardService.getPrioritySummary();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    priority
  );
});

/* Monthly Trends */
const getMonthlyTrends = asyncHandler(async (req, res) => {
  const trends =
    await dashboardService.getMonthlyTrends();

  return sendResponse(
    res,
    HTTP_STATUS.OK,
    MESSAGE.SUCCESS,
    trends
  );
});

module.exports = {
  getDashboardStats,
  getRecentQueries,
  getRecentComments,
  getQueryStatus,
  getPrioritySummary,
  getMonthlyTrends,
};