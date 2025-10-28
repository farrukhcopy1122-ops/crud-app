process.env.DOTENV_LOG = 'false';
require('dotenv').config({ silent: true });
const express = require('express');
const app = express();
// Loading PORT from env file
const PORT = process.env.PORT || 8000;
// Database
const db = require('./database/db');
db
// Importing User schema
const User = require('./models/user');

// Bcrypt
const bcrypt = require('bcryptjs');

// Template engine
app.set('view engine', 'ejs');

app.set('views', './views');

app.use(express.json());

const cors = require('cors');
app.use(cors());


app.get('/', (req, res) => { 
    res.render('index')
})



// GETTING ALL THE DATA FROM THE SERVER
app.get('/api/users', async(req, res) => {
    try {

        const users = await User.find();
        if(!users) return res.status(404).json({ Message: 'User not found.' });
        res.json(users);

    } catch (error) {
        res.status(500).json({ Message: 'Server Error' })
    }
});


// GETTING A SINGLE USER BY ID
app.get('/api/users/:id', async (req, res) => { 
    try {
        
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).json({ Message: 'User not found' });
        res.json(user);

    } catch (error) {
        res.status(400).json({ Message: 'Invalid id or request.' })
    }
    
})


// POSTING DATA FROM CLIENT TO SERVER
app.post('/api/users', async (req, res) => { 
    try {

        const { name, email } = req.body;
        if(!name || !email) return res.status(404).json({ Message: 'name and email are required' });

        // create new user
        const newUser = await User.create({ name, email });
        res.status(201).json(newUser);

    } catch (error) {
        // Handle duplicate email
        if(error.code === 11000) {
            res.status(409).json({ Message: 'Email already exist.' });
        }
    }
});


// UPDATE USER IN DATABASE
app.put('/api/users/:id', async (req, res) => { 
    
    try {
        const findId = await User.findById(req.params.id);

        if(!findId) return res.status(404).json({ Message: 'Id not found.' });

        const updateId = await User.findByIdAndUpdate(findId, req.body, {new: true})

        res.status(200).json(updateId)

    } catch (error) {
        res.status(404).json({ Message: error });
    }

})


// DELETE USER FROM DATABASE
app.delete('/api/users/:id', async (req, res) => { 
    
    try {
        
        const findID = await User.findById(req.params.id);

        if(!findID) return res.status(404).json({ Message: 'Id not found.' });

        await User.findByIdAndDelete(findID);

        res.status(200).json({ Message: 'User deleted' });

    } catch (error) {
        res.status(400).json({ Message: error });
    }

})



app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}...`);
});


























