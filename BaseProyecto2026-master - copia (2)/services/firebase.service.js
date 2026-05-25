
const { initializeApp } = require('firebase/app');
const { getFirestore } = require('firebase/firestore');
const firebaseConfig = require('../env/firebaseConfig');


const app = initializeApp(firebaseConfig);


const dbNoSQL = getFirestore(app);

console.log("Conexión exitosa a Firebase Firestore NoSQL.");

module.exports = dbNoSQL;