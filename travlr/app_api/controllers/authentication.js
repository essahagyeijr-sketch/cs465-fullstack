const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const User = mongoose.model('users');

const login = async (req, res) => {
    const user = await User.findOne({ username: req.body.username });

    if (!user || !user.validPassword(req.body.password)) {
        return res.status(401).json({ message: "Invalid login" });
    }

    const token = jwt.sign(
        { username: user.username },
        "MY_SECRET_KEY",
        { expiresIn: "1h" }
    );

    res.status(200).json({ token });
};

module.exports = { login };