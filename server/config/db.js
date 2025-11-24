const mongoose = require('mongoose');
require('dotenv').config();

mongoose.mongoose.connect(process.env.db_url)
module.exports = mongoose;