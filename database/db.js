const mongoose = require('mongoose');


function DB() {
    // CONNECT TO MONGODB CLOUD
    mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Mongodb Connected...')
}).catch((err) => {
    console.log(`Error found ${err}...`)

});

}

module.exports = DB()