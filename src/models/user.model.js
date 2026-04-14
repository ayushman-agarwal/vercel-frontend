const moongoose = require('mongoose');

const userSchema = new moongoose.Schema({
  username: {
    type: String,
    unique: [true, 'username already exists'],
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: [true, 'Email already exists']
  },
  password: {
    type: String,
    required: true
  }
});

const UserModel = moongoose.model('Users', userSchema);

module.exports = UserModel;  