    import express from 'express'
    import { config } from 'dotenv'

    config();
    const app = express()
    const PORT = process.env.PORT || 6060
    app.use(express.json())

    app.listen(PORT, () => console.log(`Server running on ${PORT}`));