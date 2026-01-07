require("dotenv").config();
require("./database");

const Person = require("./model/person");

const person = new Person({
    name: "verso",
    age: 18,
    favoriteFood: ["alloco", "frites"]
})

person.save().then((data) => console.log("person saved", data))
.catch((err) => console.log(err))
// -----------------------------------------------------------

const createManyPeople = async (arrayOfPeople) => {
  try {
    const people = await Person.create(arrayOfPeople);
    console.log("people created", people);
  } catch (error) {
    console.error("processing error:", error);
  }finally{
    console.log("process ended");
  }
};
const arrayOfPeople = [
  { name: "Alice", age: 18, favoriteFood: ["alloco", "chicken"] },
  { name: "Renoir", age: 33, favoriteFood: ["steak", "fries"] },
  { name: "Sciel", age: 33, favoriteFood: ["noodles", "pig"] },
];

createManyPeople(arrayOfPeople);
// -----------------------------------------------------------

const findPeopleByName = async (name) => {
  try {
    const user = await Person.find({name});
    console.log(user);
  } catch (error) {
    console.error("processing error:", error);
  }
  }

  findPeopleByName("Renoir");
// -----------------------------------------------------------

const findPeopleById = async (id) => {
try {
  const user = await Person.findById(id);
  console.log(user);
} catch (error) {
  console.error("processing error:", error);
}
}

findPeopleById("695ce989b22dad01a40238eb");
// -----------------------------------------------------------

const findEditSave= async (id) => {
try {
  const person = await Person.findById(id);
  if(!person) {
    console.error("Person not found");
    return;
  }
  person.favoriteFood.push("hamburger");
  const updatedPerson = await person.save();
  console.log(updatedPerson);
} catch (error) {
  console.error("processing error:", error);
}
}
findEditSave("695ce989b22dad01a40238eb");

 //-----------------------------------------------------------


const findOneUpdate = async (name) => {
  try {
    const person = await Person.findOneAndUpdate({name},{age:20},{returnDocument:"after"});    
    console.log(person);
  } catch (error) {
    console.error("processing error:", error);
  } 
}
findOneUpdate("Renoir");
 //-----------------------------------------------------------

const findOneRemove = async (name) => {
  try {
    const person = await Person.findOneAndRemove({name});    
    console.log(person);
  } catch (error) {``
    console.error("processing error:", error);
  } 
}
findOneRemove("Verso");

  // -----------------------------------------------------------
  const queryChain = async () => {
  try {
    const data = await Person.find({ favoriteFoods: 'salad' })
      .sort('name')
      .limit(2)
      .select('age')
      .exec();
    
    console.log('Query result:', data);
  } catch (err) {
    console.error('Error occurred:', err);
  }
};