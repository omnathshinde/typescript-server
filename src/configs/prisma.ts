import { Prisma, PrismaClient } from "@prisma/client";

import AppLocalStorage from "#src/base/helpers/AppLocalStorage.js";

import env from "./env.js";

const globalForPrisma = globalThis as {
	prisma?: PrismaClient;
};

const basePrisma =
	globalForPrisma.prisma ??
	new PrismaClient({
		log: env.NODE_ENV === "development" ? ["query", "info", "warn", "error"] : ["warn", "error"],
	});

const getCurrentUser = (): string => {
	return AppLocalStorage.getStore()?.user ?? "system";
};

const prismaExtension = Prisma.defineExtension({
	name: "Audit-Extension",
	query: {
		$allModels: {
			async create({ args, query }) {
				const user = getCurrentUser();
				const data = args.data as Prisma.InputJsonObject;
				(data as Record<string, unknown>).createdBy = user;
				(data as Record<string, unknown>).updatedBy = user;
				return query(args);
			},

			async createMany({ args, query }) {
				const user = getCurrentUser();
				if (Array.isArray(args.data)) {
					args.data.forEach((item) => {
						const data = item as Record<string, unknown>;
						data.createdBy = user;
						data.updatedBy = user;
					});
				} else {
					const data = args.data as Record<string, unknown>;
					data.createdBy = user;
					data.updatedBy = user;
				}
				return query(args);
			},

			async update({ args, query }) {
				const user = getCurrentUser();
				const data = args.data as Record<string, unknown>;
				data.updatedBy = user;
				return query(args);
			},

			async updateMany({ args, query }) {
				const user = getCurrentUser();
				const data = args.data as Record<string, unknown>;
				data.updatedBy = user;
				return query(args);
			},

			async delete({ model, args }) {
				const user = getCurrentUser();
				type PrismaDelegate = {
					update: (_args: { where: unknown; data: Record<string, unknown> }) => Promise<unknown>;
				};
				const delegate = (basePrisma as unknown as Record<string, PrismaDelegate>)[model];
				return delegate?.update({
					where: args.where,
					data: {
						status: false,
						deletedAt: new Date(),
						deletedBy: user,
						updatedBy: user,
					},
				});
			},

			async deleteMany({ model, args }) {
				const user = getCurrentUser();
				type PrismaDelegate = {
					updateMany: (_args: { where: unknown; data: Record<string, unknown> }) => Promise<unknown>;
				};
				const delegate = (basePrisma as unknown as Record<string, PrismaDelegate>)[model];
				return delegate?.updateMany({
					where: args.where,
					data: {
						status: false,
						deletedAt: new Date(),
						deletedBy: user,
						updatedBy: user,
					},
				});
			},
		},
	},
});

const prisma = basePrisma.$extends(prismaExtension);

if (env.NODE_ENV !== "production") {
	globalForPrisma.prisma = basePrisma;
}

export default prisma;
