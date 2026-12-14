const bcrypt = require('bcrypt')    
const User = require('../models/user')
const home = (req, res) => {
    res.render('home.ejs', {
        user: req.session.user,
    })
}


const showSignUpForm = (req, res) => {
    res.render('auth/sign-up.ejs')
}
const showSignInForm = (req, res) => {
    res.render('auth/sign-in.ejs')
}

const signUp = async (req, res) => {
    
    if (req.body.password !== req.body.confirmPassword) {
        return res.send("Passwords do not match. Please try again.");
    }
        const userInDb = await User.findOne({ username: req.body.username });

    if (userInDb) {
        return res.send("Username already exists. Please choose a different username.");
    }
const hashedPassword =  bcrypt.hashSync(req.body.password, 10);
req.body.password = hashedPassword;
    console.log(req.body);

    await User.create(req.body)
    res.send("Form submission accepted!");
};
const signIn = async (req, res) => {
const userInDatabase = await User.findOne({ username: req.body.username })
  if (!userInDatabase) {
    return res.send("Login failed. Please try again.")
  }

  const validPassword = bcrypt.compareSync(
    req.body.password,
    userInDatabase.password
  );
  if (!validPassword) {
    return res.send("Login failed. Please try again.")
  }

  
  req.session.user = {
    username: userInDatabase.username,
    _id: userInDatabase._id
  }

  res.redirect("/")
}   

const signOut = (req, res) => {
  req.session.destroy();
  res.redirect("/");
};

module.exports = {
    home,
    showSignUpForm,
    signUp,
    showSignInForm,
    signIn,
    signOut
}

