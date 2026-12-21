import express from 'express';

const router = express.Router();

router.post('/login', (req, res) => {
  const { email } = req.body;
  res.json({
    authenticated: true,
    simulated: true,
    user: {
      email,
      tier: 'Privé Circle',
    },
  });
});

router.post('/signup', (req, res) => {
  const { fullName, email, mobile } = req.body;
  res.status(201).json({
    authenticated: true,
    simulated: true,
    user: { fullName, email, mobile, tier: 'Atelier Member' },
  });
});

export default router;
