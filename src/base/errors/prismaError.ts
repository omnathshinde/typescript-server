import { Prisma } from "@prisma/client";

interface PrismaErrorResponse {
	statusCode: number;
	message: string;
}

const prismaErrorMap: Record<string, (_error: Prisma.PrismaClientKnownRequestError) => PrismaErrorResponse> = {
	P2002: (error) => {
		const field = (error.meta?.target as string[] | undefined)?.[0] || "field";
		return {
			statusCode: 409,
			message: `${field} already exists`,
		};
	},

	P2003: () => ({
		statusCode: 400,
		message: "Related resource does not exist",
	}),

	P2011: () => ({
		statusCode: 400,
		message: "Required field is missing",
	}),

	P2014: () => ({
		statusCode: 400,
		message: "Invalid relationship operation",
	}),

	P2025: () => ({
		statusCode: 404,
		message: "Record not found",
	}),

	P2021: () => ({
		statusCode: 500,
		message: "Database table does not exist",
	}),

	P2022: () => ({
		statusCode: 500,
		message: "Database column does not exist",
	}),
};

export default (error: Prisma.PrismaClientKnownRequestError): PrismaErrorResponse => {
	const handler = prismaErrorMap[error.code];

	if (handler) {
		return handler(error);
	}
	return {
		statusCode: 500,
		message: "Database operation failed",
	};
};
