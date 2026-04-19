const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://127.0.0.1:27017/travlr');

const userSchema = new mongoose.Schema({
  username: String,
  password: String
});

const User = mongoose.model('users', userSchema);

async function createUser() {
  const hashedPassword = bcrypt.hashSync('password123', 10);

  const user = new User({
    username: 'admin',
    password: hashedPassword
  });

  await user.save();

  console.log('Admin user created');
  mongoose.connection.close();
}

createUser();