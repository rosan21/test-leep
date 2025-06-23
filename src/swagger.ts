export const swaggerOptions = {
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'OMN Data Report and Data Analysis API',
        version: '1.0.0',
        description: 'API docs for OMN Data Report and Data Analysis',
      },
      servers: [
        {
          url: 'http://localhost:3000',
        },
      ],
    },
    apis: ['./src/routes/**/*.ts'], 
  };