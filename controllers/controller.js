let products = [{
    laptop: "HP",price: 50000
},{
    laptop: "Dell",price: 60000
},{
    laptop: "Lenovo",price: 40000
}]
//get methods
exports.getProducts = (req,res)=>{
    res.send(products)
}
exports.getProductsById = (req,res)=>{
    let id = req.params.id;
    res.send(products[id])
}
//post methods
exports.addProducts = (req,res)=>{
    let product = req.body;
    products.push(product);
    res.send(products)
}
//put methods
exports.updateProducts = (req,res)=>{
    let id = req.params.id;
    let product = req.body;
    products[id] = product;
    res.send(products)
}
//delete methods
exports.deleteProducts = (req,res)=>{
    let id = req.params.id;
    products.splice(id,1);
    res.send(products)
}