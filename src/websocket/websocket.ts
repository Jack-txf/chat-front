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
            console.log('WebSocket connection opened');
        };

        this.socket.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (this.callbacks[data.type]) {
                this.callbacks[data.type](data.payload);
            }
        };

        this.socket.onclose = () => {
            console.log('WebSocket connection closed');
            // 可以尝试重新连接
            // this.connect();
        };

        this.socket.onerror = (error) => {
            console.error('WebSocket error:', error);
        };
    }

    public close():void {
        this.socket?.close(); // 关闭连接
    }

    on(type: string, callback: (data: any) => void) {
        this.callbacks[type] = callback;
    }

    send(data: { type: string; payload: any }) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify(data));
        } else {
            console.error('WebSocket is not open');
        }
    }
}