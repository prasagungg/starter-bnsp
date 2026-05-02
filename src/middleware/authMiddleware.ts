import type { Request, Response, NextFunction } from "express";

export const isAuthenticated = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (req.session.user) {
    return next();
  }
  res.redirect("/auth/login");
};

export const authorize = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.session.user) {
      return res.redirect("/auth/login");
    }

    if (roles.includes(req.session.user.role)) {
      return next();
    }

    res.status(403).send("Forbidden: You don't have access to this resource");
  };
};
