import { Friend } from './friend.js';
import { randomWait } from './random.js';
import { thinking } from './thinking.js';

const responseDiv = document.getElementById('response');
const inputElement = document.getElementById('inputText');
const sendButton = document.getElementById('sendButton');

let type = undefined;
let friend = undefined;

export async function generate(value) {
    type = value;

    friend = new Friend(
        "LiquidAI/LFM2.5-1.2B-JP-202606-ONNX",
        `あなたは${type}です。タメ口で気軽に一言で返すようにしてください。`
    );
    responseDiv.innerHTML = `「${type}」を生成中...`;
    try {
        await friend.init();
    } catch (error) {
        responseDiv.innerHTML = `エラーが発生しました: ${error.message}`;
        return;
    }
    responseDiv.innerHTML = `「${type}」が生成されました。`;
    displayMode(true);
}

export function displayMode(boolean) {
    if (boolean) {
        inputText.disabled = false;
        sendButton.disabled = false;
    } else {
        inputText.disabled = true;
        sendButton.disabled = true;
    }
}

export async function sendMessage() {
    const message = inputElement.value.trim();
    if (!message) {
        return;
    }
    displayMode(false);
    responseDiv.innerHTML = "送信中...";
    await randomWait(1000, 5000);
    responseDiv.innerHTML = `「${type}」が入力しています...`;
    const response = await friend.generate(message);
    await thinking(response);
    responseDiv.innerHTML = response;
    displayMode(true);
    inputElement.value = '';
}

sendButton.addEventListener('click', sendMessage);
inputElement.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

