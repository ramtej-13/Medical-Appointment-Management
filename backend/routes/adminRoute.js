import express from 'express'
import { 
  addDoctor, 
  adminDashboard, 
  allDoctors, 
  appointmentCancel, 
  appointmentsAdmin, 
  loginAdmin 
} from '../controllers/adminController.js'

import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js'
import { changeAvailability } from '../controllers/doctorController.js'

const adminRouter = express.Router()

// ✅ Test Route (so browser does not show Cannot GET)
adminRouter.get('/', (req, res) => {
  res.send("Admin API Working")
})

// 🔓 Public Route
adminRouter.post('/login', loginAdmin)

// 🔐 Protected Routes (Require Admin Authentication)
adminRouter.post(
  '/add-doctor',
  authAdmin,
  upload.single('image'),
  addDoctor
)

adminRouter.post('/all-doctors', authAdmin, allDoctors)

adminRouter.post('/change-availability', authAdmin, changeAvailability)

adminRouter.post('/cancel-appointment', authAdmin, appointmentCancel)

adminRouter.get('/appointments', authAdmin, appointmentsAdmin)

adminRouter.get('/dashboard', authAdmin, adminDashboard)

export default adminRouter
