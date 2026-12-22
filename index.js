const express = require('express');
const app = express();
const userRoute = require('./Router/user');
const productRoute = require('./Router/product');
const cartRoute = require('./Router/cart');

app.use('/users',userRoute);
app.use('/products',productRoute);
app.use('/cart',cartRoute);

app.listen(3000,()=>{
     console.log("server running on local host 3000");
});