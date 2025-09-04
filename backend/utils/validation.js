const { body } = require("express-validator");

const ReportCreationValidation = [
    body('machine_id')
      .notEmpty().withMessage('Machine id is required'),
    body('os_type') 
      .notEmpty().withMessage("Operating system type is required"),
    body('disk_encryption')
      .notEmpty().withMessage('Disk encryption is required'),
    body('os_update')
      .notEmpty().withMessage('Operating system update is required'),
    body('antivirus') 
      .notEmpty().withMessage("Antivirus type is required"),
    body('sleep_settings')
      .notEmpty().withMessage('Sleep settings encryption is required'),
  ];

  const userSiginValidation = [
    body('username')
      .notEmpty().withMessage('Username is required')
      .isLength({ min: 3 }).withMessage('Username must be at least 3 characters long'),
    body('email')
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Invalid email address')
      .normalizeEmail(),
    body('password')
      .notEmpty().withMessage('Password is required')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
  ];

  const userLoginValidation =[
    body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email address')
    .normalizeEmail(),
    body('password')
     .notEmpty().withMessage('Password is required')
     .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
  ];

  module.exports = {
    ReportCreationValidation,
    userSiginValidation,
    userLoginValidation
  }

