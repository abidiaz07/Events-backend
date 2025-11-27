import mongoose from 'mongoose'
import ENVIRONMENT from './environment.config.js'

const connectMongoDB = async () => {
    try {
        await mongoose.connect(ENVIRONMENT.MONGODB_URI)
        console.log('✅ MongoDB Connected: ' + mongoose.connection.name)
    } 
    catch (error) {
        console.error('❌ Error connecting to MongoDB:', error.message)
        process.exit(1)
    }
}

export default connectMongoDB
