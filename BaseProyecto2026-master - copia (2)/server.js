const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public')); 


const usersRoutes = require('./routes/users.routes');
const doctorRoutes = require('./routes/doctor.routes');
const contentRoutes = require('./routes/content.routes');
const interactionRoutes = require('./routes/interaction.routes');


app.use('/users', usersRoutes); 
app.use('/doctors', doctorRoutes);

app.use('/content', contentRoutes);
app.use('/interaction', interactionRoutes);



const PORT = 5000;
app.listen(PORT, () => {
  console.log('==============================================');
  console.log(`  Servidor corriendo en: http://localhost:${PORT}`);
  console.log('  Presiona Ctrl + C para detener el proceso');
  console.log('==============================================');
});