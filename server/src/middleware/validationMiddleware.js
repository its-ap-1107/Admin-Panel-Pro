const validate = (schema) => async (req, res, next) => {
    try {
        await schema.validate(req.body, { abortEarly: false, stripUnknown: true });
        next();
    } catch (err) {
        return res.status(400).json({
            message: "Validation Error",
            errors: err.inner.map(e => ({ field: e.path, message: e.message }))
        });
    }
};

module.exports = validate;
