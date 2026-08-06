const formatDate = (date = new Date()) => {
  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

module.exports = {
  formatDate,
};