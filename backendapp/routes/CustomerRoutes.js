const customercontroller = require ("../controllers/CustomerController")

const express = require ("express")
const customerrouter = express.Router()

// customer Routes

customerrouter.post("/insertcustomer",customercontroller.insertcustomer)
customerrouter.post("/checkcustomerlogin",customercontroller.checkcustomerlogin)
customerrouter.post("/feedback",customercontroller.feedback)
customerrouter.post("/contactus",customercontroller.contactus)

customerrouter.put("/updatecustomerprofile",customercontroller.updatecustomerprofile)
customerrouter.put("/changecustomerpwd",customercontroller.changecustomerpwd)

customerrouter.get("/customerprofile/:email",customercontroller.customerprofile)
customerrouter.get("/explorearts",customercontroller.explorearts) 



module.exports = customerrouter