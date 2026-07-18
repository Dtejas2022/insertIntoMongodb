const express = require('express');
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    Name : {
        type: String,
    },
    Email : {
        type : String,
    },
    role : {
        type : String,
    }
},
{
    timestamps:true
});


const User = mongoose.model('User', userSchema);

module.exports = User
