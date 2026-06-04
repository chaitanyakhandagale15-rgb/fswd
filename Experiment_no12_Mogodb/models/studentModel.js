const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    prn: {
        type: Number,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    cieMarks: {
        type: Number,
        required: true
    }
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;