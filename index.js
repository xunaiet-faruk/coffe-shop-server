const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

const port = process.env.PORT || 3000;
//t06ulanulmeTTOLk // coffeDB
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const uri = "mongodb+srv://coffeDB:t06ulanulmeTTOLk@cluster0.kwkb8qp.mongodb.net/coffeeDB?retryWrites=true&w=majority";

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
});

async function connectDB() {
    try {
        await client.connect();
        console.log("✅ MongoDB connected");
    } catch (error) {
        console.log("❌ MongoDB error:", error);
    }
}

connectDB();

const coffeeCollection = client.db("coffeeDB").collection("coffees");

app.post('/coffe',async(req,res)=>{
    const newCoffe =req.body;
    const result = await coffeeCollection.insertOne(newCoffe)
    res.send(result)
})

app.get('/coffe',async(req,res)=>{
    const findCoffe =await coffeeCollection.find().toArray();
    res.send(findCoffe)
})

app.get('/coffe/:id',async(req,res)=>{
const id =req.params.id;
const query ={_id : new ObjectId(id)}
const result =await coffeeCollection.findOne(query)
res.send(result)
})


app.put('/coffe/:id',async(req,res)=>{
    const id =req.params.id;
    const filter ={_id : new ObjectId(id)}
    const updateCoffe =req.body;
    const updateDoc ={
        $set : updateCoffe
    }
    const result =await coffeeCollection.updateOne(filter,updateDoc)
    res.send(result)
})

app.delete('/coffe/:id',async(req,res)=>{
    const id =req.params.id
    const query ={_id : new  ObjectId(id)}
    const result =await coffeeCollection.deleteOne(query)
    res.send(result)
})

app.get("/", (req, res) => {
    res.send("Coffee server running ☕");
});



app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});
