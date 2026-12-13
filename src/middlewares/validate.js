export default function validate(schema, source = "body") {
    return async (req, res, next) => {
        try {
            req[source] = await schema.parseAsync(
                req[source]
            );
            req.validated = req[source];
            next();
        } catch (error) {

            res.status(400).json({
                success: false,
                message: "Validation error",
                errors: error.errors
            });

        }
    };
}