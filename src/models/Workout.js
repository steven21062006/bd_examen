const mongoose = require('mongoose');

// 3. Esquema de EJERCICIO (Catálogo)
const ExerciseSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    musculo: String
});

// 4. Esquema de RUTINA (Relación 1 a Muchos con User, y Muchos a Muchos con Exercises)
const RoutineSchema = new mongoose.Schema({
    nombre: { type: String, required: true }, // Ej: "Día de Pierna"
    creador_id: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', // 1 Usuario -> Muchas Rutinas
        required: true
    },
    // Relación Muchos a Muchos (Array de ejercicios)
    ejercicios: [{
        exercise_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Exercise' },
        series: Number,
        repeticiones: Number
    }]
});

module.exports = {
    Exercise: mongoose.model('Exercise', ExerciseSchema),
    Routine: mongoose.model('Routine', RoutineSchema)
};