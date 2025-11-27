import express from 'express'
import CategoryController from '../controllers/category.controller.js'
import authMiddleware from '../middleware/auth.middleware.js'

const category_router = express.Router()

category_router.post('/', authMiddleware, CategoryController.create)
category_router.get('/', CategoryController.getAll)
category_router.get('/:id', CategoryController.getById)
category_router.put('/:id', authMiddleware, CategoryController.update)
category_router.delete('/:id', authMiddleware, CategoryController.delete)

export default category_router
