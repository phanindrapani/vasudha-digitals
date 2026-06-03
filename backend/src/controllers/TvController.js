const TVCategory =
  require("../models/TVCategory");

/* GET TV CATEGORY */

const getTVCategory = async (
  req,
  res
) => {

  try {

    const categories =
      await TVCategory.find();

    res.json(categories);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/* ADD TV CATEGORY */

const addTVCategory = async (
  req,
  res
) => {

  try {

    const category =
      await TVCategory.create(req.body);

    res.json(category);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {
  getTVCategory,
  addTVCategory,
};