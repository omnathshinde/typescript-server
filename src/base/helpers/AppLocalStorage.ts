import { AsyncLocalStorage } from "async_hooks";

interface AppStorageContext {
	user: string;
}

const AppLocalStorage = new AsyncLocalStorage<AppStorageContext>();
export default AppLocalStorage;

export const getCurrentUser = (): string => {
	return AppLocalStorage.getStore()?.user || "system";
};
