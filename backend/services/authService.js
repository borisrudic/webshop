const User = require('../models/User');
const jwtHelper = require('../utils/jwtHelper');

exports.register = ({ email, password }) => User.create({ email, password });

exports.login = async ({ email, password }) => {
    const user = await User.findOne({ where: { email } });
    if (!user || !(await user.isValidPassword(password))) {
        return null;
    }
    return { user, token: jwtHelper.createToken(user) };
};
