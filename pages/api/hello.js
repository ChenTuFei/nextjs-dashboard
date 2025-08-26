// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

export default function handler(req, res) {
  res.status(200).json({ 
    message: 'Hello from Pet Adoption Dashboard API!',
    timestamp: new Date().toISOString(),
    status: 'success'
  })
}
