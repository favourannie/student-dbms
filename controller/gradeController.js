const Grade = require("../models/grade");
const Student = require("../models/students");
exports.createGrade = async (req, res) => {
  try {
    const {id: studentId} = req.params;
    const { week, punctuality, assignment, classwork, personal_defence, attendance } = req.body;
    const total = punctuality + assignment + classwork + personal_defence + attendance;
    const student = await Student.findByPk(studentId);
    if (!student) {
      return res.status(404).json({
         error: "Student not found"
         });
    }
    const grade = await Grade.create({
      week,
      punctuality,
      assignment,
      classwork,
      personal_defence,
      attendance,
      studentId,
      total
    });
    res.status(201).json({ 
        message: `Grade created successfully`, 
        data: grade
     });
  } catch (error) {
    res.status(500).json({ 
        error: error.message
    });
  }
}