// Versioned REST API Route Contract (/api/v1/)
export const API_V1_ROUTES = {
  auth: [
    'POST /api/v1/auth/send-otp',
    'POST /api/v1/auth/verify-otp',
    'POST /api/v1/auth/logout',
    'GET /api/v1/auth/me'
  ],
  organisations: [
    'POST /api/v1/organisations',
    'GET /api/v1/organisations',
    'GET /api/v1/organisations/:id',
    'PUT /api/v1/organisations/:id'
  ],
  residents: [
    'GET /api/v1/residents',
    'POST /api/v1/residents',
    'POST /api/v1/residents/import'
  ],
  issues: [
    'GET /api/v1/issues',
    'POST /api/v1/issues',
    'PUT /api/v1/issues/:id',
    'POST /api/v1/issues/:id/updates'
  ],
  finance: [
    'GET /api/v1/finance/transactions',
    'POST /api/v1/finance/transactions',
    'GET /api/v1/finance/reports'
  ]
} as const;
