const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/tp_microservices');

module.exports = mongoose;