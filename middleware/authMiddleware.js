// Ye middleware check karta hai ke user login hai ya nahi (JWT token check karke)
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization; // format: "Bearer <token>"

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return res.status(401).json({ message: "Login required. Token nahi mila." });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role } request mein add kar dete hain
    next(); // agli middleware/route par jao
  } catch (error) {
    return res.status(401).json({ message: "Invalid ya expired token." });
  }
};

// Ye middleware role-based access control ke liye hai
// Example: allowRoles("admin") -> sirf admin is route ko use kar sakega
const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Aapko is action ki permission nahi hai." });
    }
    next();
  };
};

module.exports = { protect, allowRoles };
