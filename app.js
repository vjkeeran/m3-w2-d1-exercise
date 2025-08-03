const { MongoClient } = require('mongodb');

const url = "mongodb://127.0.0.1:27017"; 
const dbName = "nodemongo";

async function run() {
  const client = new MongoClient(url);

  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const dbo = client.db(dbName);

    /* COMMENTED OUT - Initial Insertion (already done)
    const custData = [
      { name: 'John', address: 'Highway 71' },
      { name: 'Peter', address: 'Lowstreet 4' },
      { name: 'Amy', address: 'Apple st 652' },
      { name: 'Hannah', address: 'Mountain 21' },
      { name: 'Michael', address: 'Valley 345' },
      { name: 'Sandy', address: 'Ocean blvd 2' },
      { name: 'Betty', address: 'Green Grass 1' },
      { name: 'Richard', address: 'Sky st 331' },
      { name: 'Susan', address: 'One way 98' },
      { name: 'Vicky', address: 'Yellow Garden 2' },
      { name: 'Ben', address: 'Park Lane 38' },
      { name: 'William', address: 'Central st 954' },
      { name: 'Chuck', address: 'Main Road 989' },
      { name: 'Viola', address: 'Sideway 1633' }
    ];

    const result = await dbo.collection("customers").insertMany(custData);
    console.log(`Inserted ${result.insertedCount} documents`);
    */

    // 1. FIND ONE DOCUMENT
    const firstCustomer = await dbo.collection("customers").findOne();
    console.log("\nFirst customer found:");
    console.log(firstCustomer);

    // 2. FILTER DOCUMENTS (find customers at 'Park Lane 38')
    const parkLaneCustomers = await dbo.collection("customers")
      .find({ address: "Park Lane 38" })
      .toArray();
    console.log("\nCustomers at Park Lane 38:");
    console.log(parkLaneCustomers);

    // 3. SORT DOCUMENTS (alphabetically by name)
    const sortedCustomers = await dbo.collection("customers")
      .find()
      .sort({ name: 1 }) // 1 = ascending order
      .toArray();
    console.log("\nCustomers sorted by name:");
    console.log(sortedCustomers.map(c => c.name)); // Just show names for clarity

    // 4. UPDATE A DOCUMENT (change Michael's address)
    const updateResult = await dbo.collection("customers").updateOne(
      { name: "Michael" },
      { $set: { address: "New Valley 456" } }
    );
    console.log(`\nUpdated ${updateResult.modifiedCount} document(s)`);

    // 5. DELETE A DOCUMENT (remove Hannah)
    const deleteResult = await dbo.collection("customers").deleteOne(
      { name: "Hannah" }
    );
    console.log(`\nDeleted ${deleteResult.deletedCount} document(s)`);

    // 6. FINAL VERIFICATION
    const remainingCount = await dbo.collection("customers").countDocuments();
    console.log(`\nTotal customers remaining: ${remainingCount}`);

  } catch (err) {
    console.error("Error during MongoDB operation:", err);
  } finally {
    await client.close();
  }
}

run();