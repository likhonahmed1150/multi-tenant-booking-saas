function errormiddleware(error, req, res, next) {
  let status = error.statusCode || 500;
  let message = error.message || 'Internal Server Error';
  let errors = error.errors || undefined;

  if (error.name === 'ZodError' || Array.isArray(error.issues)) {
    status = 400;
    message = 'Validation failed';
    errors = (error.issues || error.errors || []).map((issue) => ({
      field: issue.path?.join('.') || 'body',
      message: issue.message,
    }));

  } else if (error.code === '23505') {
    status = 409;
    message = 'Duplicate resource or booking slot already exists.';
  } else if (error.code === '23503') {
    status = 409;
    message = 'Referenced resource does not exist.';
  } else if (error.code === '22P02') {
    status = 400;
    message = 'Invalid ID or data format.';
  }


  // ERROR STACK ///
  console.error(`[${req.method} ${req.originalUrl}]`, error.stack || error);

  const response = {
    success: false,
    status,
    message,
  };

  if (errors) {
    response.errors = errors;
  }

  // শুধু development মোডে রেসপন্সে stack trace দেখাবে
  if (process.env.NODE_ENV === 'development') {
    response.stack = error.stack;
  }

  return res.status(status).json(response);
}

module.exports = errormiddleware;