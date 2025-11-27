import CategoryService from '../services/category.service.js'
import { ServerError } from '../utils/customError.utils.js'

class CategoryController {
    static async create(request, response) {
        try {
            const { name, description, color, icon } = request.body
            const userId = request.user.id

            // Validaciones
            if (!name || name.trim().length < 2) {
                throw new ServerError(400, 'El nombre debe tener al menos 2 caracteres')
            }

            const category = await CategoryService.createCategory(name, description, color, icon, userId)

            return response.status(201).json({
                ok: true,
                status: 201,
                message: 'Categoría creada exitosamente',
                data: { category }
            })
        }
        catch (error) {
            console.log(error)
            if (error.status) {
                return response.status(error.status).json({
                    ok: false,
                    status: error.status,
                    message: error.message
                })
            }
            else {
                return response.status(500).json({
                    ok: false,
                    status: 500,
                    message: 'Error interno del servidor'
                })
            }
        }
    }

    static async getAll(request, response) {
        try {
            const categories = await CategoryService.getAllCategories()

            return response.json({
                ok: true,
                status: 200,
                data: { categories }
            })
        }
        catch (error) {
            console.log(error)
            return response.status(500).json({
                ok: false,
                status: 500,
                message: 'Error interno del servidor'
            })
        }
    }

    static async getById(request, response) {
        try {
            const { id } = request.params

            const category = await CategoryService.getCategoryById(id)

            return response.json({
                ok: true,
                status: 200,
                data: { category }
            })
        }
        catch (error) {
            console.log(error)
            if (error.status) {
                return response.status(error.status).json({
                    ok: false,
                    status: error.status,
                    message: error.message
                })
            }
            else {
                return response.status(500).json({
                    ok: false,
                    status: 500,
                    message: 'Error interno del servidor'
                })
            }
        }
    }

    static async update(request, response) {
        try {
            const { id } = request.params
            const updateData = request.body
            const userId = request.user.id

            const category = await CategoryService.updateCategory(id, updateData, userId)

            return response.json({
                ok: true,
                status: 200,
                message: 'Categoría actualizada exitosamente',
                data: { category }
            })
        }
        catch (error) {
            console.log(error)
            if (error.status) {
                return response.status(error.status).json({
                    ok: false,
                    status: error.status,
                    message: error.message
                })
            }
            else {
                return response.status(500).json({
                    ok: false,
                    status: 500,
                    message: 'Error interno del servidor'
                })
            }
        }
    }

    static async delete(request, response) {
        try {
            const { id } = request.params
            const userId = request.user.id

            await CategoryService.deleteCategory(id, userId)

            return response.json({
                ok: true,
                status: 200,
                message: 'Categoría eliminada exitosamente'
            })
        }
        catch (error) {
            console.log(error)
            if (error.status) {
                return response.status(error.status).json({
                    ok: false,
                    status: error.status,
                    message: error.message
                })
            }
            else {
                return response.status(500).json({
                    ok: false,
                    status: 500,
                    message: 'Error interno del servidor'
                })
            }
        }
    }
}

export default CategoryController
