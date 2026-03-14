import ChatWindow from '../components/chatbot/ChatWindow';

export default function Chat() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">AI Chatbot</h1>
        <p className="text-sm text-gray-500 mt-1">
          Ask our composting expert anything — powered by Google Gemini
        </p>
      </div>

      <ChatWindow />
    </div>
  );
}
