const getProduct =(req,res)=>{
      return res.status(200).send(`<h1>Fetching all products</h1>`);
};

const addProduct = (req,res)=>{
      return res.status(201).send(`<h1> Adding a new product</h1>`);
};

const getProductid = (req,res)=>{
      return res.status(200).send(`<h1>Fetching product with ID: ${req.params.id}</h1>`);
};

module.exports = {
    getProduct,
    addProduct,
    getProductid
};