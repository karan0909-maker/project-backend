const mongoose = require("mongoose")
const initData = require("./data.js")
const Listing = require("../models/listing")

main().then(()=>{console.log("connect to data base");}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderLust22');
}

async function sunio(){
    await Listing.deleteMany({})
    initData.data = initData.data.map((obj)=>({...obj, owner: '690ce8087ad8db99349c950f'}));
    await Listing.insertMany(initData.data)
    console.log("data aa gaya bhai");
}
sunio()