const getAll = (req,res)=>{
      return res.status(200).send(`<h1>Fetching all users</h1>`);
};

const  addNew =(req,res)=>{
      return res.status(201).send(`<h1> Adding a new user</h1>`); 
};


const  getid = (req,res)=>{
      return res.status(200).send(`<h1>Fetching user with ID: ${req.params.id}</h1>`);
};

module.exports = {
    getAll,
    addNew,
    getid
};