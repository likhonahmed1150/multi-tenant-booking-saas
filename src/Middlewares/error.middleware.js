function errormiddleware(error, req, res, next) {
    let status = error.statusCode || 500;
    let message = error.message || 'Internal Server Error';
    let errors = error.errors || undefined;


    if (error.name === 'ZodError') {
        status = 400;
        message = 'Validation failed';
    }
    if (error.code === "23505") {
        status = 409;
        message = 'Duplicate & resource or booking slot already exists.';
    }
    if (error.code === "23503") {
        status = 409;
        message = 'Referenced resource does not exist.';
    }
    if (error.code === "22P02") {
        status = 400;
        message = ' Invalid ID or data format.';
    }



    const response = {
        success: false,
        status,
        message
    }

    if (errors) {
        response.errors = errors;
    }

    res.status(status).json(response)

}


module.exports = errormiddleware ;