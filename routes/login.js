const express = require('express');
const upload = require('./uploads');
const fs = require('fs');
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken'); 
const { v4: uuidv4 } = require('uuid');
const sequelize = require('../DB/database'); 
const User = require('../DB/models/Users');
const target_user_profile = require('../DB/models/target_user_profile');
const Preference = require('../DB/models/Preference'); 


const router = express.Router();


//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==========================  generate Uniqe Usename auto for new user  ============================== //

const generateUniqueUsername = async (firstName, lastName) => {
  const cleanFirst = firstName.toLowerCase().replace(/[^a-z0-9]/g, '');
  const cleanLast = lastName.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  let isUnique = false;
  let finalUsername = "";

  while (!isUnique) {
    const randomNumber = Math.floor(Math.random() * 10000) + 1;
    
    finalUsername = `${cleanFirst}_${cleanLast}_${randomNumber}`;

    const existingUser = await User.findOne({ where: { username: finalUsername } });
    
    if (!existingUser) {
      isUnique = true;
    }
  }

  return finalUsername;
};





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ======================================== Signup Route ============================================= //

router.post('/signup', upload.single('profileImg'), async (req, res) => {
  try {
    const { firstName, lastName, email, password, birthDate, role } = req.body;
    const username = await generateUniqueUsername(firstName, lastName);
    console.log(req.body);
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const profileImgPath = req.file 
      ? `uploads/profiles/${req.file.filename}` 
      : 'imgs/default.png';

    const transaction = await sequelize.transaction();

    try {
      const newUser = await User.create({
        user_Id: uuidv4(),
        firstName,
        lastName,
        username: username,
        email,
        password: hashedPassword,
        birthDate,
        role,
        profileImg: profileImgPath
      }, { transaction });

      

      await target_user_profile.create({
        user_Id: newUser.user_Id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        username: newUser.username,
        role: newUser.role,
        profileImg: newUser.profileImg,
        followersCount: 0,
        followingCount: 0,
        postsCount: 0
      }, { transaction });

      await Preference.create({
        user_Id: newUser.user_Id,
        theme: 'light',
        language: 'en'
      }, { transaction });


      await transaction.commit();

      const token = jwt.sign(
        { user_Id: newUser.user_Id, role: newUser.role },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.cookie('userToken', token, {
        httpOnly: true,
        secure: false,
        sameSite: 'Lax',
        maxAge: 24 * 60 * 60 * 1000
      });

      res.status(201).json({ 
        success: true, 
        token: token, 
        user: newUser
      });
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  } catch (error) {
    console.error("❌ 🚨 SIGNUP BACKEND ERROR:");
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ======================================== Login Route ============================================== //

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { user_Id: user.user_Id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    await target_user_profile.upsert({
      user_Id: user.user_Id,
      firstName: user.firstName,
      lastName: user.lastName,
      username: user.username,
      role: user.role,
      profileImg: user.profileImg
    });

    await Preference.findOrCreate({
      where: { user_Id: user.user_Id },
      defaults: { theme: 'light', language: 'en' }
    });

    res.cookie('userToken', token, {
      httpOnly: true,    
      secure: false,      
      sameSite: 'Lax',   
      maxAge: 24 * 60 * 60 * 1000 
    });

    res.json({
      success: true,
      token: token,
      user: {
        user_Id: user.user_Id,
        firstName: user.firstName,
        role: user.role,
        profileImg: user.profileImg,
        username:user.username,
        lastName: user.lastName,
        userEmail: user.email,
        birthDate: user.birthDate,
      }
    });

  } catch (error) {
    console.error('❌ Login Error:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ========================================== Log Out ================================================ //


router.post('/logout', (req, res) => {
  try {
    res.clearCookie('userToken', {
      httpOnly: true,
      sameSite: 'Lax',
      secure: false
    });

    if (req.session) {
      req.session.destroy();
    }

    console.log("User logged out successfully and cookie cleared.");
    
    res.status(200).json({ 
      success: true, 
      message: "Logged out successfully" 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});


module.exports = router;