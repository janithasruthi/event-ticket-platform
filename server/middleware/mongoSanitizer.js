
const sanitizeObject = (value) => {
  // Handle arrays
  if (Array.isArray(value)) {
    return value.map(sanitizeObject);
  }

  // Handle objects
  if (value !== null && typeof value === "object") {
    const cleanObject = {};

    for (const key of Object.keys(value)) {
      // Remove MongoDB operator keys and dotted keys
      if (key.startsWith("$") || key.includes(".")) {
        continue;
      }

      cleanObject[key] = sanitizeObject(value[key]);
    }

    return cleanObject;
  }

  // Keep normal values unchanged
  return value;
};

// Express middleware
const mongoSanitizer = (req, res, next) => {
  // 1. Sanitize request body
  if (req.body && typeof req.body === "object") {
    req.body = sanitizeObject(req.body);
  }

  // 2. Sanitize route parameters
  if (req.params && typeof req.params === "object") {
    req.params = sanitizeObject(req.params);
  }

  // 3. Sanitize query parameters
  // Express 5 req.query is read-only,
  // so we create a separate sanitized copy.
  req.sanitizedQuery = sanitizeObject(req.query);

  next();
};

module.exports = mongoSanitizer;
