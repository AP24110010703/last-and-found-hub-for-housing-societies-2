const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');

const makeAdmin = async () => {
    try {
        await connectDB();
        
        let user = await User.findOne({ email: 'bhuvana4149@gmail.com' });
        if (user) {
            user.isAdmin = true;
            await user.save();
            console.log(`\n✅ Success! The user with email: ${user.email} is now an ADMIN.\n`);
            console.log('You can now log in with that email to access the Admin Dashboard.');
        } else {
            user = await User.create({
                name: 'Admin',
                email: 'bhuvana4149@gmail.com',
                password: '41494149',
                isAdmin: true
            });
            console.log(`\n✅ Success! Created new ADMIN user with email: ${user.email}.\n`);
            console.log('You can now log in with the password 41494149 to access the Admin Dashboard.');
        }
    } catch (err) {
        console.error('Error connecting to database:', err);
    } finally {
        process.exit();
    }
};

makeAdmin();
