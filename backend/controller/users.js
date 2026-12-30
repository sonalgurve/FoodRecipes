const User = require('../models/users');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSignup = async (req, res) => {
   const {username, email, password} = req.body;
   if(!username || !email || !password) {
      return res.json({message: "Please provide all required fields"});
   }
   let user = await User.findOne({email});
  if (user) {
    return res.status(409).json({
        message: "Email already exists. Please login."
    });
}
    const hashPwd = await bcrypt.hash(password,10)

   const users = await User.create({username, email, password:hashPwd});
   let token = jwt.sign({email, id:users._id}, process.env.SECRET_KEY)
   return res.status(200).json({token, users});
}

const userLogin = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Please provide email and password"
        });
    }

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(404).json({
            message: "Email not registered"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({
            message: "Incorrect password"
        });
    }

    const token = jwt.sign(
        { email, id: user._id },
        process.env.SECRET_KEY,
        { expiresIn: "1d" }
    );

    return res.status(200).json({
        token,
        user: {
            username: user.username,
            email: user.email,
            _id: user._id
        }
    });
};

const getUser = async (req, res) => {
const user = await User.findById(req.params.id)
res.json({email:user.email})
}

module.exports = { userSignup, userLogin, getUser };