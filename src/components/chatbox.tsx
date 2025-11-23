import React, { useState, useRef, useEffect } from "react";

interface Message {
  input: string;
  reply: any | null;
}

const commonQues = [
  "What are the two user roles available during the sign-up process?",
  "How do package purchasing options differ for each role?",
  "Are there any unique benefits to choosing the Builder role over the Participant role?",
  "What is the range for an initial package purchase for a participant?",
  "Can participants use crypto to purchase packages, and if so, what is the maximum purchase limit?",
  "Are participants charged a fee for crypto purchases, and how much is it?",
  "How are package upgrades managed if a participant wants to increase the package value above the initial purchase?",
  "What conditions must be met for a package to be considered active?",
  "What happens if all sub-packages within a participants package expire?",
  "Are participants allowed to purchase another package if their first package has expired?",
  "How is the monthly maintenance fee for participants determined?",
  "How can participants receive a reduction in monthly fees?",
  "What are the package value caps for each Builder level?",
  "What are the referral requirements for advancing from one Builder level to the next?",
  "How does the bonus usage policy differ at each Builder level?",
];

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onClose, onOpen }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [loader, setLoader] = useState(false);
  const chatEndRef = useRef<null | HTMLDivElement>(null);
  const chatContainerRef = useRef<null | HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function to reset body style when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loader]);

  const handleSendClick = async () => {
    if (inputValue.trim() === "") return;

    setMessages((prev) => [...prev, { input: inputValue, reply: null }]);
    setLoader(true);
    const query = encodeURIComponent(inputValue);
    const url = `https://mainnet-chatbot-api.bidsmart.live/query?namespace=USALL&query=${query}&LLM=claude`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      setMessages((prev) =>
        prev.map((msg, index) =>
          index === prev.length - 1 ? { ...msg, reply: data } : msg
        )
      );
      setLoader(false);
      setInputValue("");
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoader(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendClick();
    }
  };

  const handleSuggestedQuestionClick = (question: string) => {
    setInputValue(question);
    handleSendClick();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-[500px]:left-6">
      {/* Chatbot Button */}
      {!isOpen && (
        <button
          aria-label="Open Chat"
          onClick={onOpen}
          className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform duration-300 ease-in-out"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
          </svg>
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div
          ref={chatContainerRef}
          className="w-96 h-[500px] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700 max-[500px]:w-[unset]"
        >
          {/* Header */}
          <header className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-4 flex items-center justify-between">
            <h1 className="font-bold tracking-wide text-white text-lg">
              BID SMART
            </h1>
            <button
              onClick={onClose}
              className="text-white hover:bg-blue-700/50 p-2 rounded-full transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </header>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50 dark:bg-gray-800">
            {/* Initial Welcome Message */}
            {messages.length === 0 && (
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold">
                    BS
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-700 rounded-xl p-4 shadow-md">
                  <p className="text-gray-700 dark:text-gray-200">
                    {/* Hello! I am BidSmart ChatBot. How can I help you today? */}
                    Chat support will be available soon! We’re still making
                    updates to ensure everything runs smoothly. Stay tuned!
                  </p>
                  {/* <div className="mt-4 bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
                    <h4 className="text-sm italic text-gray-500 font-medium mb-2">
                      Suggested questions
                    </h4>
                    {commonQues.map((question, index) => (
                      <p
                        key={index}
                        onClick={() => handleSuggestedQuestionClick(question)}
                        className="text-gray-600 dark:text-gray-300 p-2 cursor-pointer hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        <span className="mr-2 text-blue-600 font-bold">
                          {index + 1}
                        </span>
                        {question}
                      </p>
                    ))}
                  </div> */}
                </div>
              </div>
            )}

            {/* Message History */}
            {messages.map((msg, index) => (
              <div key={index} className="space-y-4">
                {/* User's question */}
                <div className="flex justify-end items-center gap-4">
                  <div className="bg-blue-100 dark:bg-gray-700 rounded-xl p-3 max-w-[75%] shadow-sm">
                    <p className="text-gray-800 dark:text-gray-200">
                      {msg.input}
                    </p>
                  </div>
                  <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                    I
                  </div>
                </div>

                {/* Bot's response */}
                {msg.reply && (
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold">
                      BS
                    </div>
                    <div className="bg-white dark:bg-gray-700 rounded-xl p-4 shadow-md max-w-[75%]">
                      {msg.reply.reply
                        .split("\n\n")
                        .map((ele: string, idx: number) => (
                          <div
                            key={idx}
                            className="mb-2 text-gray-700 dark:text-gray-200"
                          >
                            <p>{ele}</p>
                          </div>
                        ))}
                      <div className="mt-4 bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
                        <h4 className="text-sm italic text-gray-500 font-medium mb-2">
                          Suggested questions
                        </h4>
                        {msg.reply.additional_questions
                          .split("\n\n")
                          .map((ele: string, idx: number) => (
                            <p
                              key={idx}
                              onClick={() => {
                                handleSuggestedQuestionClick(ele.split(".")[1]);
                              }}
                              className="text-gray-600 dark:text-gray-300 p-2 cursor-pointer hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                            >
                              {ele}
                            </p>
                          ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loader && (
              <div className="flex justify-center items-center py-4">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600 dark:border-blue-400"></div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <footer className="bg-white dark:bg-gray-900 px-6 py-4 flex items-center border-t border-gray-200 dark:border-gray-700">
            {/* <input
              className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full px-4 py-2 mr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="Type your message..."
              type="text"
              value={inputValue}
              // onChange={(e) => setInputValue(e.target.value)}
              // onKeyDown={handleKeyDown}
            />
            <button
              // onClick={handleSendClick}
              className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-2 rounded-full hover:opacity-90 transition-opacity"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button> */}
          </footer>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
