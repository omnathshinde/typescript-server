export interface ApiSuccessResponse<T> {
	success: true;
	statusCode: number;
	message: string;
	data: T;
}

export interface ApiErrorResponse {
	success: false;
	statusCode: number;
	message: string;
	errors?: unknown;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;
