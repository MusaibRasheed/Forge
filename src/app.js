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

App.get('/notes',(req,res) => {
    res.status(200).json({
        message:"Notes Fetch Successfully",
        notes:notes

    })

})

App.delete('/notes/:index' ,(req,res) => {

    const index = req.params.index /*2 */
    delete notes [index]

    res.status(200).json({
        message:"Deleted note Successfully"

    })
})

     






module.exports=App











