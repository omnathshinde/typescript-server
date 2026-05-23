declare namespace Express {
	interface Response {
		sendSuccess: <T>(_statusCode?: number, _message?: string, _data: T) => Response;
		sendError: (_statusCode?: number, _message?: string, _errors?: unknown) => void;
	}

	interface User {
		id?: string;
		username: string;
	}

	interface Request {
		user?: User;
	}
}
