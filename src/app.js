//server create hoga
const express = require('express')

const App= express()

const notes =[]
App.use(express.json())


App.post('/notes',(req,res) => {
    notes.push(req.body)
    res.status(201).json({
        message:"note created successfully"
    })


})


module.exports=App







