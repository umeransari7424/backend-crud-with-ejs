const express = require('express')
const app = express()
const path = require('path')
const userModel = require('./models/users')

app.set('view engine','ejs')
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,'public')))

app.get('/',(req,res)=>{
    res.render('index')
})

app.post('/create', async (req,res)=>{
     try {
    const { name, email, imgUrl } = req.body;
     await userModel.create({ name, email, imgUrl });
    res.status(201).redirect('/read');
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: 'Error creating user' });
  }
})

app.get('/read',async (req,res)=>{
    try {
    const allUsers = await userModel.find();
    res.render('read', { users: allUsers });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching users');
  }
})

app.get('/delete/:id', async (req,res)=>{
    const id = req.params.id
    await userModel.findByIdAndDelete(id)
    res.redirect('/read')
})

app.get('/edit/:id', async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);
    if (!user) return res.status(404).send("User not found");
    res.render('edit', { user });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error loading edit page');
  }
});

app.post('/edit/:id', async (req,res)=>{
    const id = req.params.id
    await userModel.findByIdAndUpdate(id,{
        name:req.body.name,
        email:req.body.email,
        imgUrl:req.body.imgUrl,
    })
    res.redirect('/read')
})

app.listen('3000',()=>{
    console.log("app working")
})