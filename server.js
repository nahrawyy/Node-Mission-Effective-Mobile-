require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./DB/database');
const cookieParser = require('cookie-parser');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const jwt = require('jsonwebtoken');

const app = express();

// 2. connect app with server
const server = http.createServer(app);

// 3. create Socket.io 
const io = new Server(server);

// 4. settings of (Middlewares)
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());
app.set('socketio', io);

// 5. models
const User = require('./DB/models/Users');
const Post = require('./DB/models/posts');
const Comment = require('./DB/models/comments');
const Likes = require('./DB/models/likes');
const Message = require('./DB/models/messages');
const Block = require('./DB/models/blocks');
const Preference = require('./DB/models/Preference');
const target_users = require('./DB/models/target_user_profile');
const Notifications = require('./DB/models/notifications');
const follow_request = require('./DB/models/follow_request');


const UserNotifications = require('./DB/models/user_Notifications');
const UserSecurity = require('./DB/models/user_Privacy');
const UserBio = require('./DB/models/user_Bio');



// (Associations)
// likes & Posts with Users and target_users Models
User.hasMany(Post, { foreignKey: 'user_Id' });
Post.belongsTo(User, { foreignKey: 'user_Id' });

User.hasMany(Likes, { foreignKey: 'liker_Id', as: 'userLikes' });
Likes.belongsTo(User, { foreignKey: 'liker_Id', as: 'liker' });

Post.hasMany(Likes, { foreignKey: 'post_Id', as: 'postLikes' });
Likes.belongsTo(Post, { foreignKey: 'post_Id', as: 'post' });

User.hasMany(Likes, { foreignKey: 'postOwner_Id', as: 'receivedLikes' });
Likes.belongsTo(User, { foreignKey: 'postOwner_Id', as: 'postOwner' });

Likes.belongsTo(target_users, { foreignKey: 'liker_Id', as: 'LikerProfile', constraints: false });
Post.belongsTo(target_users, { foreignKey: 'user_Id', targetKey: 'user_Id', as: 'postOwner' });


Post.belongsToMany(User, { 
  through: Likes, 
  foreignKey: 'post_Id', 
  otherKey: 'liker_Id',
  as: 'likedByUsers',
  constraints: false 
});

User.belongsToMany(Post, { 
  through: Likes, 
  foreignKey: 'liker_Id', 
  otherKey: 'post_Id',
  as: 'likedPosts',
  constraints: false 
});





// follow Request & targe_users
target_users.hasMany(follow_request, { foreignKey: 'receiver_Id', sourceKey: 'user_Id', as: 'FollowStatus', constraints: false });
follow_request.belongsTo(target_users, { foreignKey: 'sender_Id', targetKey: 'user_Id', as: 'senderProfile' });

target_users.hasMany(follow_request, { foreignKey: 'sender_Id', sourceKey: 'user_Id', as: 'FollowingStatus', constraints: false });
follow_request.belongsTo(target_users, { foreignKey: 'receiver_Id', targetKey: 'user_Id', as: 'receiverProfile' });



// user_Blocks & targe_users
target_users.hasMany(Block, { foreignKey: 'blocked_Id', sourceKey: 'user_Id', as: 'BlockedByMe', constraints: false });
target_users.hasMany(Block, { foreignKey: 'blocker_Id', sourceKey: 'user_Id', as: 'BlockedMe', constraints: false });
Block.belongsTo(target_users, { foreignKey: 'blocked_Id', targetKey: 'user_Id', as: 'blockedUserProfile' });
Block.belongsTo(target_users, { foreignKey: 'blocker_Id', targetKey: 'user_Id', as: 'blockerUserProfile' });


target_users.hasMany(Block, { foreignKey: 'blocker_Id', sourceKey: 'user_Id', as: 'BlockedByMee', constraints: false });

target_users.hasMany(Block, { foreignKey: 'blocked_Id', sourceKey: 'user_Id', as: 'BlockedMee', constraints: false });

Block.belongsTo(target_users, { foreignKey: 'blocked_Id', targetKey: 'user_Id', as: 'blockedUserProfilee' });

Block.belongsTo(target_users, { foreignKey: 'blocker_Id', targetKey: 'user_Id', as: 'blockerUserProfilee' });


// User & Preferance
User.hasOne(Preference, { foreignKey: 'user_Id', as: 'preferences' });
Preference.belongsTo(User, { foreignKey: 'user_Id' });



// Comment & User
User.hasMany(Comment, { foreignKey: 'user_Id', as: 'userComments' });
Comment.belongsTo(User, { foreignKey: 'user_Id', as: 'commenter' });

Post.hasMany(Comment, { foreignKey: 'post_Id', as: 'postComments' });
Comment.belongsTo(Post, { foreignKey: 'post_Id', as: 'commentedPost' });



// ================================================================ //
// ================================================================ //
User.hasOne(target_users, { foreignKey: 'user_Id', as: 'profile' });
// ================================================================ //
// ================================================================ //


// notification with profile
target_users.hasMany(Notifications, { foreignKey: 'sender_Id', as: 'sentNotifications', constraints: false });
target_users.hasMany(Notifications, { foreignKey: 'receiver_Id', as: 'receivedNotifications', constraints: false });


Notifications.belongsTo(target_users, { foreignKey: 'sender_Id', as: 'sender', constraints: false });
Notifications.belongsTo(target_users, { foreignKey: 'receiver_Id', as: 'receiver', constraints: false });


// user notifications settinfs with User
User.hasOne(UserNotifications, { foreignKey: 'user_Id', as: 'notificationSettings' });
UserNotifications.belongsTo(User, { foreignKey: 'user_Id' });

User.hasOne(UserSecurity, { foreignKey: 'user_Id', as: 'privacySettings' });
UserSecurity.belongsTo(User, { foreignKey: 'user_Id' });

// Messages with User
User.hasMany(Message, { foreignKey: 'sender_Id', as: 'sentMessages' });
Message.belongsTo(User, { foreignKey: 'sender_Id', as: 'sender' });

User.hasMany(Message, { foreignKey: 'receiver_Id', as: 'receivedMessages' });
Message.belongsTo(User, { foreignKey: 'receiver_Id', as: 'receiver' });

// Bio relation mapped to the main User model
User.hasOne(UserBio, { foreignKey: 'user_Id', as: 'bio' });
UserBio.belongsTo(User, { foreignKey: 'user_Id' });





// 6. (Static Files)
app.use(express.static(path.join(__dirname, 'front_end')));
app.use('/back_end', express.static('back_end'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 7. (Routes)
const loginroute = require('./routes/login'); 
const homepageroute = require('./routes/homepage');
const messageroute = require('./routes/messages');
const modals = require('./routes/modals');
const blockandsecurity = require('./routes/blockandsecurity');

// -- Use Routes
app.use('/api', loginroute);
app.use('/api', homepageroute);
app.use('/api', modals);
app.use('/api', messageroute);
app.use('/api', blockandsecurity);



// 8. Socket.io
// server.js with socket setup
io.on('connection', (socket) => {
  
  socket.on('join', (username) => {
    socket.join(username);
  });
});

// 9. SPA Path  
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'front_end', 'public', 'homepage', 'homepage.html'));
});



// DBs & Sequalize connection
const PORT = 3000;

sequelize.sync({alter: true})
  .then(() => {
    console.log('🚀 Database System Initialized successfully.');
    server.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Database Sync Error:', err);
    console.error('❌ FAILED SYNC ERROR:', err.name);
    console.error('❌ FULL ERROR:', err.message);
  });
