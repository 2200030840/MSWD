const Artwork = require("../models/Artwork");
const Customer = require ("../models/Customer")
const Feedback = require ("../models/Feedback")
const ContactUs = require ("../models/ContactUs")

const insertcustomer = async (request,response) => {
    try 
    {
      const input = await request.body;
      const customer = new Customer(input);
      await customer.save();
      response.send('Registered Successfully');
    } 
    catch(e) 
    {
      response.status(500).send(e.message);
    }
}

const updatecustomerprofile = async (request, response) => 
{
  try 
  {
    const input = request.body;
    const email = input.email; 
    const customer = await Customer.findOne({ email });
    if (!customer) 
    {
      response.status(200).send('Customer not found with the provided email id');
    }
    for (const key in input) 
    {
      if (key !== 'email' && input[key]) {
        customer[key] = input[key];
      }
    }
    await customer.save();
    response.status(200).send('Customer Profile Updated Successfully');
  } 
  catch (e) 
  {
    response.status(500).send(e.message);
  }
};


const checkcustomerlogin = async (request, response) => 
{
     try 
     {
       const input = request.body
       const customer = await Customer.findOne(input)
       response.json(customer)
     } 
     catch (error) 
     {
       response.status(500).send(error.message);
     }
};

const customerprofile = async (request, response) => 
{
      try 
      {
        const email = request.params.email
        const customer = await Customer.findOne({email})
        if(customer)
        {
          response.json(customer) 
        }
        else
        {
          return response.status(200).send('Customer not found with the provided email id');
        }
        
      } 
      catch (error) 
      {
        response.status(500).send(error.message);
      }
};

const explorearts = async (request, response) => 
{
   try 
   {
     const arts = await Artwork.find();
     if(arts.length==0)
     {
       response.status(200).send("DATA NOT FOUND");
     }
     else
     {
       response.json(arts);
     }
   } 
   catch (error) 
   {
     response.status(500).send(error.message);
   }
};

const changecustomerpwd = async (request, response) => {
  try 
  {
    const {email, oldpassword, newpassword } = request.body;

    const customer = await Customer.findOne({ email, password: oldpassword });
    
     if (!customer) 
    {
      response.status(400).send('Invalid Old Password');
    }
    else
    {
        if(oldpassword==newpassword)
        {
          response.status(400).send('Both Passwords are Same');
        }
        else
        {
          await Customer.updateOne({email},{ $set: { password: newpassword } });
          response.json('Password Updated Successfully');
        }
      
    }
  } 
  catch (error) 
  {
    response.status(500).send(error.message);
  }
};

const feedback = async (request,response) => {
  try 
  {
    const input = await request.body;
    const customerfeedback = new Feedback(input);
    await customerfeedback.save();
    response.send('Submitted Successfully');
  } 
  catch(e) 
  {
    response.status(500).send(e.message);
  }
}

const contactus = async (request,response) => {
  try 
  {
    const input = await request.body;
    const contactus = new ContactUs(input);
    await contactus.save();
    response.send('Submitted Successfully');
  } 
  catch(e) 
  {
    response.status(500).send(e.message);
  }
}

module.exports = {insertcustomer,checkcustomerlogin,updatecustomerprofile,customerprofile,explorearts,changecustomerpwd,feedback,contactus}