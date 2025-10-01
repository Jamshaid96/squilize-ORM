// This file defines the User table structure

module.exports = (sequelize, DataTypes) => {
  // Define User model
  const User = sequelize.define('User', {
    // id field is created automatically by Sequelize
    
    // Name field
    name: {
      type: DataTypes.STRING,
      allowNull: false, // This field is required
      validate: {
        notEmpty: true // Cannot be empty string
      }
    },
    
    // Email field
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, // Email must be unique
      validate: {
        isEmail: true, // Must be valid email format
        notEmpty: true
      }
    },
    
    // Password field (will store hashed password)
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [6, 100] // Password length between 6-100 characters
      }
    }
  }, {
    // Table options
    tableName: 'users', // Name of table in database
    timestamps: true, // Adds createdAt and updatedAt fields automatically
  });

  return User;
};