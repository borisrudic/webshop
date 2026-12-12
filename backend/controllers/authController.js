const authService = require('../services/authService');

function hasCredentials({ email, password }) {
    return typeof email === 'string' && email.trim() && typeof password === 'string' && password;
}

exports.register = async (req, res) => {
    if (!hasCredentials(req.body)) {
        return res.status(400).json({ error: 'Email i šifra su obavezni.' });
    }

    try {
        const { id, email, isAdmin } = await authService.register(req.body);
        res.status(201).json({ id, email, isAdmin });
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ error: 'Korisnik sa ovim imejlom već postoji.' });
        }
        res.status(500).json({ error: 'Registracija nije uspela.' });
    }
};

exports.login = async (req, res) => {
    if (!hasCredentials(req.body)) {
        return res.status(400).json({ error: 'Email i šifra su obavezni.' });
    }

    try {
        const session = await authService.login(req.body);
        if (!session) {
            return res.status(401).json({ error: 'Pogrešan imejl ili šifra.' });
        }
        const { token, user } = session;
        res.json({ token, email: user.email, isAdmin: user.isAdmin, id: user.id });
    } catch {
        res.status(500).json({ error: 'Prijava nije uspela.' });
    }
};
