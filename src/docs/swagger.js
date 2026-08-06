// const swaggerJsdoc = require("swagger-jsdoc");
// const swaggerUi = require("swagger-ui-express");

// const options = {
//   definition: {
//     openapi: "3.0.3",

//     info: {
//       title: "Query Management System API",
//       version: "1.0.0",
//       description:
//         "REST API documentation for the MERN Query Management System.",
//       contact: {
//         name: "Rutvik Khurpade",
//         email: "admin@qms.com",
//       },
//     },

//     servers: [
//       {
//         url: "http://localhost:5000/api",
//         description: "Development Server",
//       },
//     ],

//     components: {
//       securitySchemes: {
//         bearerAuth: {
//           type: "http",
//           scheme: "bearer",
//           bearerFormat: "JWT",
//         },
//       },

//       schemas: {
//         LoginRequest: {
//           type: "object",
//           required: ["email", "password"],
//           properties: {
//             email: {
//               type: "string",
//               example: "admin@qms.com",
//             },
//             password: {
//               type: "string",
//               example: "Admin@123",
//             },
//           },
//         },

//         RegisterRequest: {
//           type: "object",
//           required: [
//             "firstName",
//             "lastName",
//             "email",
//             "password",
//           ],
//           properties: {
//             firstName: {
//               type: "string",
//               example: "John",
//             },
//             lastName: {
//               type: "string",
//               example: "Doe",
//             },
//             email: {
//               type: "string",
//               example: "john@example.com",
//             },
//             password: {
//               type: "string",
//               example: "Password@123",
//             },
//             role: {
//               type: "string",
//               example: "USER",
//             },
//           },
//         },

//         Category: {
//           type: "object",
//           properties: {
//             name: {
//               type: "string",
//               example: "Technical",
//             },
//             description: {
//               type: "string",
//               example: "Technical related issues",
//             },
//           },
//         },

//         Query: {
//           type: "object",
//           properties: {
//             title: {
//               type: "string",
//               example: "Printer Not Working",
//             },
//             description: {
//               type: "string",
//               example: "Office printer is offline",
//             },
//             priority: {
//               type: "string",
//               example: "HIGH",
//             },
//             category: {
//               type: "string",
//               example: "6851bd4d61...",
//             },
//           },
//         },

//         Comment: {
//           type: "object",
//           properties: {
//             comment: {
//               type: "string",
//               example: "Please restart your printer.",
//             },
//           },
//         },
//       },
//     },

//     security: [
//       {
//         bearerAuth: [],
//       },
//     ],
//   },

//   apis: [
//     "./src/routes/*.js",
//     "./src/controllers/*.js",
//   ],
// };

// const swaggerSpec = swaggerJsdoc(options);

// module.exports = {
//   swaggerUi,
//   swaggerSpec,
// };

const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.3",

    info: {
      title: "Query Management System (QMS) API",
      version: "1.0.0",
      description:
        "RESTful API documentation for the Query Management System (QMS) built with Node.js, Express.js, MongoDB and JWT Authentication.",

      contact: {
        name: "Rutvik Khurpade",
        email: "admin@qms.com",
      },

      license: {
        name: "MIT",
      },
    },

    servers: [
      {
        url: "http://localhost:5000/api",
        description: "Development Server",
      },
    ],

    tags: [
      {
        name: "Authentication",
        description: "Authentication APIs",
      },
      {
        name: "Users",
        description: "User Management APIs",
      },
      {
        name: "Categories",
        description: "Category Management APIs",
      },
      {
        name: "Queries",
        description: "Query Management APIs",
      },
      {
        name: "Comments",
        description: "Comment Management APIs",
      },
      {
        name: "Dashboard",
        description: "Dashboard Analytics APIs",
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description:
            "Enter JWT token without Bearer prefix.",
        },
      },

      schemas: {
        LoginRequest: {
  type: "object",
  required: ["email", "password"],
  properties: {
    email: {
      type: "string",
      format: "email",
      example: "admin@qms.com",
    },
    password: {
      type: "string",
      example: "Admin@123",
    },
  },
},

RegisterRequest: {
  type: "object",
  required: [
    "firstName",
    "lastName",
    "email",
    "password",
  ],
  properties: {
    firstName: {
      type: "string",
      example: "John",
    },
    lastName: {
      type: "string",
      example: "Doe",
    },
    email: {
      type: "string",
      format: "email",
      example: "john@example.com",
    },
    password: {
      type: "string",
      example: "Password@123",
    },
    role: {
      type: "string",
      enum: [
        "SUPER_ADMIN",
        "ADMIN",
        "USER",
      ],
      example: "USER",
    },
  },
},

User: {
  type: "object",
  properties: {
    _id: {
      type: "string",
      example: "6892bd44d8ab123456789012",
    },
    firstName: {
      type: "string",
      example: "John",
    },
    lastName: {
      type: "string",
      example: "Doe",
    },
    email: {
      type: "string",
      example: "john@example.com",
    },
    role: {
      type: "string",
      enum: [
        "SUPER_ADMIN",
        "ADMIN",
        "USER",
      ],
      example: "USER",
    },
    isActive: {
      type: "boolean",
      example: true,
    },
  },
},

Category: {
  type: "object",
  required: [
    "name",
  ],
  properties: {
    name: {
      type: "string",
      example: "Technical",
    },
    description: {
      type: "string",
      example: "Technical related issues",
    },
  },
},

Query: {
  type: "object",
  required: [
    "title",
    "description",
    "category",
    "priority",
  ],
  properties: {
    title: {
      type: "string",
      example: "Printer Not Working",
    },
    description: {
      type: "string",
      example:
        "Office printer is not responding.",
    },
    category: {
      type: "string",
      example:
        "6892bd44d8ab123456789012",
    },
    priority: {
      type: "string",
      enum: [
        "LOW",
        "MEDIUM",
        "HIGH",
        "CRITICAL",
      ],
      example: "HIGH",
    },
    assignedTo: {
      type: "string",
      example:
        "6892bd44d8ab123456789012",
    },
  },
},

Comment: {
  type: "object",
  required: [
    "comment",
  ],
  properties: {
    comment: {
      type: "string",
      example:
        "Please restart the printer and try again.",
    },
  },
},
      },

      responses: {
        BadRequest: {
          description: "Bad Request",
        },

        Unauthorized: {
          description: "Unauthorized",
        },

        Forbidden: {
          description: "Forbidden",
        },

        NotFound: {
          description: "Resource Not Found",
        },

        Conflict: {
          description: "Conflict",
        },

        InternalServerError: {
          description: "Internal Server Error",
        },
      },
    },

    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  apis: [
    "./src/routes/*.js",
  ],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  swaggerSpec,
};