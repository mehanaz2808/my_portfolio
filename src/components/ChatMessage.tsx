import { User, Sparkles } from 'lucide-react';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: React.ReactNode;
  isTyping?: boolean;
}

const ChatMessage = ({ role, content, isTyping }: ChatMessageProps) => {
  const isUser = role === 'user';

  return (
    <div className={`group w-full ${isUser ? 'bg-white' : 'bg-gray-50'} border-b border-gray-200`}>
      <div className="max-w-3xl mx-auto px-4 py-6 flex gap-6">
        <div className="flex-shrink-0">
          {isUser ? (
            <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-sm bg-gray-800 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          )}
        </div>
        <div className="flex-1 space-y-4 text-gray-800 leading-relaxed">
          {isTyping ? (
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          ) : (
            content
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
