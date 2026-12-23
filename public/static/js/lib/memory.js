
export class Memory{
    constructor() {
        this.messages = [];
    }

    addMessage(role, content) {
        console.log(`Adding message - Role: ${role}, Content: ${content}`);
        this.messages.push({ role, content });
    }

    getMessages() {
        console.log("Retrieving messages from memory:", this.messages);
        return this.messages;
    }
}
