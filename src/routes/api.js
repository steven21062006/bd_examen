const express = require('express');
const router = express.Router();
const { User, Profile } = require('../models/User');
const { Routine, Exercise } = require('../models/Workout');

// --- RUTAS DE USUARIO ---

// 1. Registrar Usuario (Directo, sin errores 500)
router.post('/register', async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.json({ msg: 'Usuario creado', user });
    } catch (error) { res.status(500).json(error); }
});

// 2. Crear Perfil
router.post('/profile', async (req, res) => {
    try {
        const profile = await Profile.create(req.body);
        res.json({ msg: 'Perfil creado', profile });
    } catch (error) { 
        res.status(500).json({ error: 'Error o el usuario ya tiene perfil' }); 
    }
});

// --- RUTAS DE ENTRENAMIENTO ---

// 3. Crear Ejercicio
router.post('/exercise', async (req, res) => {
    const ex = await Exercise.create(req.body);
    res.json(ex);
});

// 4. Crear Rutina
router.post('/routine', async (req, res) => {
    try {
        const routine = await Routine.create(req.body);
        res.json(routine);
    } catch (error) { res.status(500).json(error); }
});

// 5. Agregar Ejercicio a Rutina
router.put('/routine/add-exercise', async (req, res) => {
    const { routine_id, exercise_id, series, repeticiones } = req.body;
    try {
        const routine = await Routine.findById(routine_id);
        routine.ejercicios.push({ exercise_id, series, repeticiones });
        await routine.save();
        res.json({ msg: 'Ejercicio agregado a la rutina', routine });
    } catch (error) { res.status(500).json(error); }
});

// 6. VER TODO COMPLETO
router.get('/full-routine/:id', async (req, res) => {
    try {
        const routine = await Routine.findById(req.params.id)
            .populate('creador_id', 'username email')
            .populate('ejercicios.exercise_id');
        res.json(routine);
    } catch (error) { res.status(500).json(error); }
});

// --- FUNCIONES WEB ---

// 7. LOGIN SIMPLE (El que funcionaba antes)
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        // Busca directamente si coincide email y password
        const user = await User.findOne({ email, password });
        if (user) {
            res.json({ msg: 'Login exitoso', user });
        } else {
            res.status(401).json({ error: 'Correo o contraseña incorrectos' });
        }
    } catch (error) { res.status(500).json(error); }
});

// 8. LISTAR TODAS
router.get('/routines/all', async (req, res) => {
    try {
        const routines = await Routine.find().populate('ejercicios.exercise_id');
        res.json(routines);
    } catch (error) { res.status(500).json(error); }
});

// 9. GENERADOR DE RUTINAS (Dejamos el Pro aleatorio que sí funcionaba)
router.post('/seed-data', async (req, res) => {
    try {
        let exercise = await Exercise.findOne();
        if (!exercise) exercise = await Exercise.create({ nombre: "Burpees", musculo: "Full Body" });

        const tipos = ["Full Body", "Pierna", "Brazo", "Pecho", "Espalda", "Cardio", "Yoga", "CrossFit", "HIIT", "Abdominales"];
        const niveles = ["Explosivo", "Principiante", "Avanzado", "Matutino", "Nocturno", "Spartan", "Quema-Grasa", "Vikingo", "Relax", "Express"];

        const rutinasNuevas = [];
        for (let i = 0; i < 10; i++) {
            const tipoRandom = tipos[Math.floor(Math.random() * tipos.length)];
            const nivelRandom = niveles[Math.floor(Math.random() * niveles.length)];
            const numeroRandom = Math.floor(Math.random() * 100);

            rutinasNuevas.push({
                nombre: `${tipoRandom} ${nivelRandom} #${numeroRandom}`,
                creador_id: req.body.user_id,
                ejercicios: [{ exercise_id: exercise._id, series: 4, repeticiones: 12 }]
            });
        }
        await Routine.insertMany(rutinasNuevas);
        res.json({ msg: "¡10 Rutinas generadas!" });
    } catch (error) { res.status(500).json(error); }
});

// 10. BORRAR TODO
router.delete('/routines/clean', async (req, res) => {
    try {
        await Routine.deleteMany({});
        res.json({ msg: "¡Limpiado!" });
    } catch (error) { res.status(500).json(error); }
});

// 11. BORRAR UNA
router.delete('/routine/:id', async (req, res) => {
    try {
        await Routine.findByIdAndDelete(req.params.id);
        res.json({ msg: "Eliminado" });
    } catch (error) { res.status(500).json(error); }
});

module.exports = router;