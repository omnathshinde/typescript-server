import type { NextFunction, Request, Response } from "express";

import AppLocalStorage from "#src/base/helpers/AppLocalStorage.js";

export const auditHandler = (req: Request, _res: Response, next: NextFunction) => {
	AppLocalStorage.run({ user: req.user?.username || "system" }, () => next());
};
