import { User, Briefcase, Code, Mail, MessageCircle, Zap } from 'lucide-react';

interface WelcomeScreenProps {
  onSuggestionClick: (suggestion: string) => void;
}

const WelcomeScreen = ({ onSuggestionClick }: WelcomeScreenProps) => {
  const mainSuggestions = [
    {
      icon: User,
      text: "Tell me about yourself",
      query: "Tell me about yourself and your background"
    },
    {
      icon: Briefcase,
      text: "What's your experience?",
      query: "What is your professional experience?"
    },
    {
      icon: Code,
      text: "What are your skills?",
      query: "What technical skills do you have?"
    },
    {
      icon: Mail,
      text: "How can I contact you?",
      query: "How can I get in touch with you?"
    }
  ];

  const keywords = [
    "Python", "SQL", "Data Pipeline", "AWS", "Spark", "ETL",
    "Data Warehouse", "Analytics", "BigQuery", "Redshift", "Data Lake",
    "Machine Learning", "Hire me", "Available", "Open roles", "Data Engineering"
  ];

  return (
    <div className="flex-1 flex items-center justify-center p-4 overflow-y-auto">
      <div className="max-w-4xl w-full space-y-8 py-8">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <img
              src="/WhatsApp Image 2025-11-18 at 8.52.56 PM.jpeg"
              alt="Mehanaz Mohammad"
              className="w-32 h-32 rounded-2xl object-cover shadow-lg border-4 border-blue-100"
            />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Mehanaz Mohammad</h1>
            <p className="text-xl text-blue-600 font-semibold mt-2">Data Engineer</p>
          </div>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Welcome to my interactive portfolio! Ask me anything about my experience, skills, projects, or how we can work together.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {mainSuggestions.map((suggestion) => {
            const Icon = suggestion.icon;
            return (
              <button
                key={suggestion.text}
                onClick={() => onSuggestionClick(suggestion.query)}
                className="group p-4 rounded-xl bg-gray-50 border border-gray-200 hover:border-gray-300 hover:bg-gray-100 transition-all text-left hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-gray-600 group-hover:text-gray-900 transition-colors" />
                  </div>
                  <span className="text-gray-700 group-hover:text-gray-900 transition-colors font-medium">
                    {suggestion.text}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Quick Keywords</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {keywords.map((keyword) => (
              <button
                key={keyword}
                onClick={() => onSuggestionClick(keyword)}
                className="px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 text-blue-700 hover:from-blue-100 hover:to-blue-200 transition-all text-sm font-medium hover:shadow-md"
              >
                {keyword}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
          <div className="flex gap-2">
            <MessageCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700">
              💡 <strong>Tip:</strong> You can also type any keyword or question directly in the chat below!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
