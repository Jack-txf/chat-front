import {allChatStorage} from '../rquest/storage'

export class WebSocketService {
    private socket: WebSocket | null = null;
    private callbacks: Record<string, (data: any) => void> = {};

    constructor() { // 构造方法，直接连接
        let chattoken:string|null = allChatStorage.get('chattoken');
        if ( chattoken ) {
            this.connect(chattoken);
        }
    }

    private connect(chattoken:string) {
        this.socket = new WebSocket('ws://127.0.0.1:9005/txfChat?token=' + chattoken);

        this.socket.onopen = () => {
            console.log('WebSocket打开');
        };

        this.socket.onmessage = (event) => {
            const message = JSON.parse(event.data);
            if (this.callbacks[message.type]) {
                // 如果有对应类型的回调，则调用它
                this.callbacks[message.type](message.content);
            } else {
                // 如果没有对应类型的回调，可以选择记录日志或做其他处理
                console.warn(`没有相应类型的消息处理: ${message.type}`);
            }
        };

        this.socket.onclose = () => {
            console.log('WebSocket connection closed');
            // 可以尝试重新连接
        };

        this.socket.onerror = (error) => {
            console.error('WebSocket error:', error);
            // 发生错误
            this.close(); // 关闭
            allChatStorage.clear();
        };
    }

    public close():void {
        this.socket?.close(); // 关闭连接
    }

    public on(type: string, callback: (data: any) => void) {
        this.callbacks[type] = callback;
    }

    public send(data: { type: string; content: any }) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify(data));
        } else {
            console.error('WebSocket还没打开呢');
        }
    }

    public isOpen():boolean {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            return true;
        } else {
            return false;
        }
    }
}