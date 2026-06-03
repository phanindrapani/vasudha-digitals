// const { catalogData, topOffers } = require('../data/catalogData')

// const contactMessages = []

// function getCatalog(req, res) {
//   res.json({
//     categories: catalogData,
//     offers: topOffers,
//     generatedAt: new Date().toISOString()
//   })
// }

// function postContact(req, res) {
//   const { name, email, phone, message, category } = req.body || {}

//   if (!name || !email || !message) {
//     return res.status(400).json({
//       success: false,
//       message: 'Name, email, and message are required.'
//     })
//   }

//   const record = {
//     name,
//     email,
//     phone: phone || '',
//     category: category || 'General',
//     message,
//     createdAt: new Date().toISOString()
//   }

//   contactMessages.push(record)

//   res.status(201).json({
//     success: true,
//     message: 'Thanks for contacting Sri vasudha Digitals. We will get back to you shortly.',
//     record
//   })
// }

// module.exports = { getCatalog, postContact }
