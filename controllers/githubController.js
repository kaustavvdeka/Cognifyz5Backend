const { getUserRepos } = require("../services/githubService");

const fetchRepos = async (req, res, next) => {
  try {
    const username = req.params.username;
    const repos = await getUserRepos(username);

    res.json({
      success: true,
      count: repos.length,
      data: repos,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { fetchRepos };