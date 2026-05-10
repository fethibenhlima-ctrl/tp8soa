const mongoose = require('../db/connection');

const Movie = mongoose.model('Movie', {
  title: String,
  description: String,
});

module.exports = Movie;