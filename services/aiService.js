module.exports = async (question) => {
  if (question.toLowerCase().includes("maharashtra")) {
    return "Mumbai";
  }
  return "AI";
};