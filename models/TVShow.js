const mongoose = require('../db/connection');

const TVShow = mongoose.model('TVShow', {
  title: String,
  description: String,
});

module.exports = TVShow;