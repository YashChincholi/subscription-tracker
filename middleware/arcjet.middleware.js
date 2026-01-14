import aj from "../config/arcjet.js";

const arcjetMiddleware = async (req, res, next) => {
  try {
    const decision = await aj.protect(req, { requested: 1 });
    if (decision.isDenied()) {
      if (decision.reason.isBot())
        res.status(403).json({ error: "Bot detected" });
      if (decision.reason.isRateLimit())
        res.status(429).json({ error: "Rate limit exceeded" });

      return res.status(403).json({ error: "Access denied" });
    }
    next();
  } catch (error) {
    //   res.send(401).json({ message: `Arcjet error: ${error}` });
    console.log(`Arcjet Middleware Error: ${error}`);
    next(error);
  }
};

export default arcjetMiddleware;
