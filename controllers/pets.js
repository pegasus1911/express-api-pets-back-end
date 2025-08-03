const Pet = require('../models/pet.js')
const express = require('express')
const router = express.Router()


// routers

//create and post pets
router.post('/', async (req, res) => {
    try {
        const createdPet = await Pet.create(req.body)
        res.status(201).json(createdPet)
    }
    catch (err) {
        res.status(500).json({ err: err.message })
    }

})
router.get('/', async (req, res) => {
    try {
        const foundPets = await Pet.find()
        res.status(200).json(foundPets)
    }
    catch (err) {
        res.status(500).json({ err: err.message })
    }
});
router.get('/:petId', async (req, res) => {
    try {
        const foundPet = await Pet.findById(req.params.petId)
        if (!foundPet) {
            res.status(404)
            throw new Error('not found this pet id')
        }
        res.status(200).json(foundPet)
    } catch (err) {
        if (res.statusCode === 404) {
            res.json({ err: err.message })
        }
        res.status(500).json({ err: err.message })
    }
})
router.delete('/:petId', async (req, res) => {
    try {
        const petToDelete = req.params.petId
        if (!petToDelete) {
            res.status(404)
            throw new Error('we cant find this pet')
        }
        await Pet.findByIdAndDelete(req.params.petId)
        res.status(200).json({ message: 'deleted successfully' })
    } catch (err) {
        if (res.statusCode === 404) {
            res.json({ err: err.message })
        }
        res.status(500).json({ err: err.message })

    }
})
router.put('/:petId', async (req, res) => {
    const petsToEdit = req.params.petId
    try {
        const update = await Pet.findByIdAndUpdate(petsToEdit, req.body,{new:true})
        if (!update) {
            res.status(404)
            throw new Error('pet with this id is not found')
        }
        res.status(200).json({ update })
    } catch (err) {
        if (res.statusCode === 404) {
            res.json({ err: err.message })
        } else {
            res.status(500).json({ err: err.message })
        }
    }
})
//export routers
module.exports = router