const express= require('express')
const { registerUser, loginUser, googleLogin, getUserDetails, updateProfile, getAllUsers } = require('./Controllers/AuthController')
const JWTMiddleware = require('./Middlewares/JWTMiddleware')
const multerConfig = require('./Middlewares/multerMiddleware')
const { addBook, getAllBooks, getLimitedBooks, getSingleBook, userBook, buyerBook, buyBook } = require('./Controllers/BookController')
const JWTAdminMiddleware = require('./Middlewares/JWTAdminMiddleware')

const router = express.Router()

router.post('/registerUser', registerUser)

router.post('/loginUser', loginUser)

router.post('/googleLogin', googleLogin)

router.post('/addbook', JWTMiddleware, multerConfig.array('uploadedImages'), addBook)

router.get('/getAllBooks', JWTMiddleware, getAllBooks)

router.get('/getLimitedBooks',getLimitedBooks)

router.get('/:id/getSingleBook',JWTMiddleware,getSingleBook)

router.get('/getUserDetails', JWTMiddleware, getUserDetails)

router.put('/:id/updateUser',JWTMiddleware,multerConfig.single('proPic'), updateProfile)

router.get('/getAllUsers', JWTAdminMiddleware, getAllUsers)

// router.get('/getBuyerBook',JWTMiddleware,getBuyerBook)

router.patch('/:id/makepayment',JWTMiddleware,buyBook)

router.get('/userBook',JWTMiddleware, userBook)

router.get('/buyerbooks',JWTMiddleware, buyerBook)

module.exports = router