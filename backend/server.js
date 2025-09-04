const app = require('./app');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const rateLimit = require('express-rate-limit');

dotenv.config();
const PORT = process.env.PORT || 4000;
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });



app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000
}));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
