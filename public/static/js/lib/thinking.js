function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function thinking(text){
    const length = [...text].length;
    const delayTime = length * 250;
    await delay(delayTime);
}
