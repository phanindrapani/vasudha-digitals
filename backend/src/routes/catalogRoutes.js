const express = require('express')
const { getCatalog, postContact } = require('../controllers/catalogController')

const router = express.Router()

router.get('/catalog', getCatalog)
router.post('/contact', postContact)

module.exports = router
