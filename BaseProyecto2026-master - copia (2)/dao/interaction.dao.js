const dbNoSQL = require('../services/firebase.service');
const dbSQL = require('../services/mysql.service');

let collection, getDocs;
try {
    const firestoreWeb = require('firebase/firestore');
    collection = firestoreWeb.collection;
    getDocs = firestoreWeb.getDocs;
} catch (e) {}

const interactionDao = {};

interactionDao.registrarClic = async (req, res) => {
    const { users_id_user, doctors_id_doctors, product_name, type, comment, rating } = req.body;

    const nuevaInteraccion = {
        users_id_user: users_id_user ? parseInt(users_id_user) : null,
        doctors_id_doctors: doctors_id_doctors ? parseInt(doctors_id_doctors) : null,
        product_name: product_name || "Desconocido",
        type: type || "click",
        comment: comment || "",
        rating: rating ? parseInt(rating) : 0,
        fecha_registro: new Date().toISOString()
    };

    try {
        let docId;
        if (typeof dbNoSQL.collection === 'function') {
            const docRef = await dbNoSQL.collection('interacciones').add(nuevaInteraccion);
            docId = docRef.id;
        } else {
            const docRef = await addDoc(collection(dbNoSQL, "interacciones"), nuevaInteraccion);
            docId = docRef.id;
        }

        res.status(201).json({
            mensaje: "Evento analitico registrado en Firebase NoSQL con exito",
            id_nosql: docId
        });
    } catch (error) {
        res.status(500).json({ error: "Error al registrar analitica NoSQL." });
    }
};

interactionDao.ejecutarETL = async (req, res) => {
    try {
        let docs = [];

        if (typeof dbNoSQL.collection === 'function') {
            const snapshot = await dbNoSQL.collection('interacciones').get();
            docs = snapshot.docs;
        } else {
            const querySnapshot = await getDocs(collection(dbNoSQL, "interacciones"));
            docs = querySnapshot.docs;
        }
        
        if (!docs || docs.length === 0) {
            return res.json({ mensaje: "El almacenamiento NoSQL esta vacio." });
        }

        let insertadosCount = 0;

        for (const documento of docs) {
            const datos = documento.data();

            const users_id_user = datos.users_id_user ? parseInt(datos.users_id_user) : null;
            const doctors_id_doctors = datos.doctors_id_doctors ? parseInt(datos.doctors_id_doctors) : null;
            const product_name = datos.product_name ? datos.product_name.substring(0, 45) : 'Desconocido';
            const type = datos.type ? datos.type.substring(0, 45) : 'click';
            const comment = datos.comment ? datos.comment.substring(0, 100) : '';
            const rating = datos.rating ? parseInt(datos.rating) : 0; 

            try {
                await dbSQL.query(
                    `INSERT INTO interaction 
                    (users_id_user, doctors_id_doctors, product_name, type, comment, rating) 
                    VALUES (?, ?, ?, ?, ?, ?);`,
                    [users_id_user, doctors_id_doctors, product_name, type, comment, rating]
                );
                insertadosCount++;
            } catch (fkError) {
                console.log("Registro omitido por conflicto relacional.");
            }
        }

        res.json({
            mensaje: "Proceso ETL Ejecutado con Exito!",
            detalles: `Se extrajeron, transformaron y cargaron correctamente ${insertadosCount} registros en MySQL.`
        });

    } catch (error) {
        res.status(500).json({ error: "Fallo critico en el motor de migracion ETL." });
    }
};

module.exports = interactionDao;