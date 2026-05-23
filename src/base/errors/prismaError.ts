import { Prisma } from "@prisma/client";
import { StatusCodes } from "http-status-codes";

interface PrismaErrorResponse {
	statusCode: number;
	message: string;
}

type PrismaErrorCode = "P2002" | "P2003" | "P2011" | "P2014" | "P2021" | "P2022" | "P2025";

const prismaErrorMap: Record<PrismaErrorCode, (_error: Prisma.PrismaClientKnownRequestError) => PrismaErrorResponse> = {
	P2002: (error) => {
		const field = (error.meta?.target as string[] | undefined)?.[0] || "field";
		return {
			statusCode: StatusCodes.CONFLICT,
			message: `${field} already exists`,
		};
	},

	P2003: () => ({
		statusCode: StatusCodes.BAD_REQUEST,
		message: "Related resource does not exist",
	}),

	P2011: () => ({
		statusCode: StatusCodes.BAD_REQUEST,
		message: "Required field is missing",
	}),

	P2014: () => ({
		statusCode: StatusCodes.BAD_REQUEST,
		message: "Invalid relationship operation",
	}),

	P2025: () => ({
		statusCode: StatusCodes.NOT_FOUND,
		message: "Record not found",
	}),

	P2021: () => ({
		statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
		message: "Database table does not exist",
	}),

	P2022: () => ({
		statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
		message: "Database column does not exist",
	}),
};

export default (error: Prisma.PrismaClientKnownRequestError): PrismaErrorResponse => {
	const handler = prismaErrorMap[error.code as PrismaErrorCode];
	if (handler) {
		return handler(error);
	}
	return {
		statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
		message: "Database operation failed",
	};
};
