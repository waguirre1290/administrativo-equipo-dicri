const authService = require("../services/auth.service");

exports.login = async (req, res) => {
  const { usuario, password } = req.body;

  try {
    const data = await authService.login({ usuario, password });
    return res.json(data);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};
