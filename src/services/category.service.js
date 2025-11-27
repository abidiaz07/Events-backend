import CategoryRepository from '../repositories/category.repository.js'
import { ServerError } from '../utils/customError.utils.js'

class CategoryService {
    static async createCategory(name, description, color, icon, userId) {
        const existing_category = await CategoryRepository.getByName(name)
        if (existing_category) {
            throw new ServerError(400, 'Ya existe una categoría con ese nombre')
        }

        const category = await CategoryRepository.create({
            name,
            description,
            color,
            icon,
            createdBy: userId
        })

        return category
    }

    static async getAllCategories() {
        const categories = await CategoryRepository.getAll({ isActive: true })
        return categories
    }

    static async getCategoryById(categoryId) {
        const category = await CategoryRepository.getById(categoryId)
        if (!category) {
            throw new ServerError(404, 'Categoría no encontrada')
        }
        return category
    }

    static async updateCategory(categoryId, updateData, userId) {
        const category = await CategoryRepository.getById(categoryId)
        if (!category) {
            throw new ServerError(404, 'Categoría no encontrada')
        }

        if (category.createdBy.toString() !== userId) {
            throw new ServerError(403, 'No tienes permiso para editar esta categoría')
        }

        const updated_category = await CategoryRepository.updateById(categoryId, updateData)
        return updated_category
    }

    static async deleteCategory(categoryId, userId) {
        const category = await CategoryRepository.getById(categoryId)
        if (!category) {
            throw new ServerError(404, 'Categoría no encontrada')
        }

        if (category.createdBy.toString() !== userId) {
            throw new ServerError(403, 'No tienes permiso para eliminar esta categoría')
        }

        await CategoryRepository.deleteById(categoryId)
        return true
    }
}

export default CategoryService
