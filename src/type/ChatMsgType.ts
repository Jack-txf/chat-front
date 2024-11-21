export interface ChatMsgType {
    content: string,
    isSelf: boolean
}

export interface HistoryMsg {
    fromUser: number,
    fromNick: string,
    toUser: number,
    msgDesc: string,
    createTime: Date
}