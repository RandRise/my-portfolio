export default function About() {
    return (
        <section id="about" className="bg-black px-6 py-20 text-white">
            <div className="mb-12 mx-auto max-w-6xl">
                <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gray-500">
                    Who I Am
                </p>
                <h2 className="mb-6 text-4xl font-black md:text-5xl">About Me</h2>
                <p className="text-lg max-w-2xl leading-8 text-gray-400">
                    Developer with 2 years of experience specializing in AI-powered applications and intelligent systems.
                    Skilled in Python, machine learning, and LLM integration with strong backend foundations.
                    Designed and built an AI chatbot platform using RAG, OpenAI APIs, vector databases, and web crawling.
                    Experienced in event-driven architecture with RabbitMQ.
                    Strong knowledge of databases (PostgreSQL).
                    Familiar with LangChain, fine-tuning (LoRA/QLoRA), and prompt engineering.
                </p>
            </div>
        </section>
    );
}