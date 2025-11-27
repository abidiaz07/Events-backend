import Categories from '../models/Category.model.js'

class CategoryRepository {
    static async create(categoryData) {
        const category = await Categories.create(categoryData)
        return category
    }

    static async getAll(filters = {}) {
        const categories = await Categories.find(filters)
        return categories
    }

    static async getById(category_id) {
        const category = await Categories.findById(category_id)
        return category
    }

    static async updateById(category_id, new_values) {
        const category_updated = await Categories.findByIdAndUpdate(
            category_id,
            { ...new_values, modified_at: Date.now() },
            { new: true }
        )
        return category_updated
    }

    static async deleteById(category_id) {
        await Categories.findByIdAndDelete(category_id)
        return true
    }

    static async getByName(name) {
        const category = await Categories.findOne({ name: name })
        return category
    }
}

export default CategoryRepository
