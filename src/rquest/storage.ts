// localStorage！！
interface StorageService {
    get<T>(key: string): T | null;
    set<T>(key: string, value: T): void;
    remove(key: string): void;
    clear(): void;
}

class LocalStorageService implements StorageService {
    private readonly prefix: string;

    constructor(prefix: string = '') {
        this.prefix = prefix;
    }
    get<T>(key: string): T | null {
        const storedValue = localStorage.getItem(`${this.prefix}${key}`);
        if (storedValue === null) {
            return null;
        }
        try {
            return JSON.parse(storedValue) as T;
        } catch (error) {
            console.error(`Error parsing stored value for key "${key}":`, error);
            return null;
        }
    }

    set<T>(key: string, value: T): void {
        try {
            const stringValue = JSON.stringify(value);
            localStorage.setItem(`${this.prefix}${key}`, stringValue);
        } catch (error) {
            console.error(`Error storing value for key "${key}":`, error);
            // 你可以在这里添加额外的错误处理逻辑，比如通知用户
        }
    }

    remove(key: string): void {
        try {
            localStorage.removeItem(`${this.prefix}${key}`);
        } catch (error) {
            console.error(`Error removing key "${key}":`, error);
            // 你可以在这里添加额外的错误处理逻辑
        }
    }

    clear(): void {
        try {
            for (let i = localStorage.length - 1; i >= 0; i--) {
                const key = localStorage.key(i);
                if (key?.startsWith(this.prefix)) {
                    localStorage.removeItem(key);
                }
            }
        } catch (error) {
            console.error('Error clearing storage:', error);
            // 你可以在这里添加额外的错误处理逻辑
        }
    }
}

// 创建一个全局可用的实例（可选）
const allChatStorage = new LocalStorageService('allChat_'); // 你可以根据需要添加前缀来避免键名冲突

export { StorageService, LocalStorageService, allChatStorage };