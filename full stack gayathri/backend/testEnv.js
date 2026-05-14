const dotenv = require('dotenv');
dotenv.config();
console.log('--- ENV TEST ---');
console.log('MONGO_URI:', process.env.MONGO_URI ? 'FOUND' : 'NOT FOUND');
if (process.env.MONGO_URI) {
    console.log('URI Prefix:', process.env.MONGO_URI.substring(0, 20));
}
console.log('--- END TEST ---');
