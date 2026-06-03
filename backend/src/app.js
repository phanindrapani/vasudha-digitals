const express = require("express")
const cors = require("cors")

const productRoutes =
  require("./routes/productRoutes")

const tvRoutes =
  require("./routes/tvRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send(
    "SRIVASUDHA DIGITALS API RUNNING"
  )
})
/* PRODUCT ROUTES */

app.use(
  "/api/products",
  productRoutes
)

/* TV CATEGORY ROUTES */

app.use(
  "/api/tv-category",
  tvRoutes
)
module.exports = app