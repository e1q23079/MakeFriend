import { pipeline } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.4.0-next.1";
import { Memory } from "./memory.js";

export class Friend {
    constructor(modelName, systemPrompt) {
        this.generator = null;
        this.modelName = modelName;
        this.systemPrompt = systemPrompt;
        this.memory = new Memory();
    }

    async init() {
        try {
            console.log(`Initializing LLM with model: ${this.modelName}`);
            console.log(`System prompt: ${this.systemPrompt}`);
            this.generator = await pipeline(
                "text-generation",
                this.modelName,
                { dtype: "q4f16", device: "webgpu" }
                // { dtype: "fp32", device: "wasm", model_file_name: "model_q8"}
            );
            console.log("LLM initialized successfully");
        } catch (error) {
            console.error("Error initializing LLM:", error);
            throw error;
        }
    }

    async generate(userPrompt) {
        if (!this.generator) {
            console.error("LLM not initialized");
            return;
        }

        const options = {
            max_new_tokens: 128,
            do_sample: true,
            temperature: 0.1,
            top_k: 50,
            repetition_penalty: 1.05,
        };

        this.memory.addMessage("user", userPrompt);

        const message = [
            { role: "system", content: this.systemPrompt },
            ...this.memory.getMessages()
        ]

        try {
            console.log(`Generating text for prompt: ${userPrompt}`);
            const result = await this.generator(message, options);
            console.log(result);
            const generatedContent = result[0].generated_text.at(-1).content;
            this.memory.addMessage("assistant", generatedContent);
            return generatedContent;
        } catch (error) {
            console.error("Error generating text:", error);
            this.memory.messages.pop();
        }
    }
}
