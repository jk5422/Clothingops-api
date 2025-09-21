// CommonJS example — adjust to ESM if you use import/export
const swaggerJSDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'ClothingOps API',
            version: '1.0.0',
            description: 'API docs for ClothingOps'
        },
        // Either include base '/api' here or include it in the path annotations below
        servers: [
            { url: `http://localhost:${process.env.PORT}/api/v1`, description: 'Local server' }
            // If you mount your API under /api, you may set url: 'http://localhost:5000/api'
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        }
    },
    apis: ['./src/routes/*.js', './src/models/*.js'] // <-- make sure this matches your folder
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;
