const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models/index');
require('dotenv').config();

exports.register = async (req, res) => {
      const {username, email, password } = req.body;
  
      // if (!email || !password || !role) {
      //   return res.status(400).json({ message: 'Email, password and role are required' });
      // }
  
      const hashed = await bcrypt.hash(password, 10);
  
      const user = await User.create({ email, password: hashed, name:username });
  
      res.status(201).json({ email: user.email});
  
    
  };
  

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  console.log(user)
  // if (!user || !(bcrypt.compare(password, user.password))) {
  //   return res.status(401).json({ message: 'Invalid credentials' });
  // }
  const token = jwt.sign({ id: user?.id || "objectId",}, process.env.JWT_SECRET);
  res.json({ token, });
};
