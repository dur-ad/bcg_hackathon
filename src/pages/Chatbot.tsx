import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Send, ArrowLeft, Sparkles, TrendingUp, X } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Recommendation {
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

const Chatbot = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dreamJob = location.state?.dreamJob || "Your Dream Career";
  const selectedCharacter = location.state?.selectedCharacter || 'sarah';
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hello! I'm your Time Travel Ally. I see you're interested in ${dreamJob}. To give you the best career guidance, I need to ask you 7 questions. Let's start!`,
    },
    {
      role: "assistant",
      content: "What are your top 3 skills or talents?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [questionCount, setQuestionCount] = useState(1);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [showRecommendationsPopup, setShowRecommendationsPopup] = useState(false);
  const [isGeneratingResults, setIsGeneratingResults] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 6 Questions for career assessment
  const questions = [
    "What are your top 3 skills or talents?",
    "What type of work environment do you prefer? (Remote, office, outdoors, etc.)",
    "What salary range are you aiming for?",
    "How important is work-life balance to you?",
    "Do you prefer working alone or in a team?",
    "What industries or fields interest you most?"
  ];

  // Auto-scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Character-based recommendations
  const getCharacterRecommendations = () => {
    if (selectedCharacter === 'sarah') {
      return [
        {
          title: "Musician",
          description: "Express your creativity through music and potentially build a career in performance, composition, or music production",
          priority: "high" as const,
        },
        {
          title: "Artist",
          description: "Create visual art and express your creativity through painting, digital art, or other artistic mediums",
          priority: "high" as const,
        },
        {
          title: "Graphic Designer",
          description: "Combine art and technology to create visual communications and design solutions",
          priority: "medium" as const,
        },
      ];
    } else { // ahmed
      return [
        {
          title: "Quantitative Analyst",
          description: "Use mathematical and statistical methods to analyze financial markets and develop trading strategies",
          priority: "high" as const,
        },
        {
          title: "Data Scientist",
          description: "Extract insights from data using statistical analysis, machine learning, and programming",
          priority: "high" as const,
        },
        {
          title: "Financial Analyst",
          description: "Evaluate investment opportunities and provide financial guidance to businesses and individuals",
          priority: "medium" as const,
        },
      ];
    }
  };

  const [recommendations, setRecommendations] = useState<Recommendation[]>(getCharacterRecommendations());

  // Mock AI responses based on dream job
  const getMockResponse = (userMessage: string, dreamJob: string): string => {
    const responses = {
      "software engineer": [
        "Great choice! Software engineering is a rapidly evolving field. I recommend starting with a strong foundation in programming languages like Python, JavaScript, or Java. Consider contributing to open-source projects to build your portfolio.",
        "For software engineering, focus on both technical skills and problem-solving abilities. Look into data structures, algorithms, and system design. Also, consider specializing in areas like web development, mobile apps, or AI/ML.",
        "Software engineering offers excellent growth opportunities! I suggest starting with online courses on platforms like Coursera or Udemy, then building real projects to showcase your skills."
      ],
      "doctor": [
        "Becoming a doctor is a noble and challenging path! You'll need to complete pre-med coursework, take the MCAT, and attend medical school. Start by volunteering in healthcare settings to gain experience.",
        "The medical field requires dedication and years of study. Focus on biology, chemistry, and physics in your undergraduate studies. Consider shadowing physicians to understand different specialties.",
        "Medical school is competitive, so maintain a high GPA and gain clinical experience early. Research different medical specialties to find what aligns with your interests and values."
      ],
      "artist": [
        "Art is a beautiful career path that requires both creativity and business skills! Start building a portfolio of your best work and consider art school or self-directed learning.",
        "As an artist, you'll need to develop both your creative skills and marketing abilities. Consider selling your work online, participating in art shows, and building a social media presence.",
        "The art world is diverse - explore different mediums and styles. Consider commercial art, fine art, or digital art based on your interests. Build relationships with other artists and art communities."
      ]
    };

    const jobKey = dreamJob.toLowerCase();
    const jobResponses = responses[jobKey as keyof typeof responses] || [
      `That's an exciting career choice! ${dreamJob} offers many opportunities for growth and development. Let me help you explore the path to success.`,
      `For ${dreamJob}, I recommend researching the industry requirements, necessary skills, and potential career paths. Start by connecting with professionals in this field.`,
      `Great choice! ${dreamJob} is a field with lots of potential. Focus on building relevant skills, gaining experience, and networking with industry professionals.`
    ];

    return jobResponses[Math.floor(Math.random() * jobResponses.length)];
  };

  const updateRecommendations = (dreamJob: string) => {
    const jobRecommendations = {
      "software engineer": [
        {
          title: "Master Programming Fundamentals",
          description: "Learn core languages like Python, JavaScript, or Java through online courses and practice",
          priority: "high" as const,
        },
        {
          title: "Build a GitHub Portfolio",
          description: "Create and showcase real projects that demonstrate your coding skills",
          priority: "high" as const,
        },
        {
          title: "Contribute to Open Source",
          description: "Start contributing to open-source projects to gain experience and network",
          priority: "medium" as const,
        },
      ],
      "doctor": [
        {
          title: "Complete Pre-Med Requirements",
          description: "Focus on biology, chemistry, physics, and maintain a high GPA",
          priority: "high" as const,
        },
        {
          title: "Gain Clinical Experience",
          description: "Volunteer or work in healthcare settings to understand the field",
          priority: "high" as const,
        },
        {
          title: "Prepare for MCAT",
          description: "Study for and take the Medical College Admission Test",
          priority: "medium" as const,
        },
      ],
      "artist": [
        {
          title: "Build Your Portfolio",
          description: "Create a diverse collection of your best artwork across different mediums",
          priority: "high" as const,
        },
        {
          title: "Develop Online Presence",
          description: "Showcase your work on social media and art platforms like Instagram and Behance",
          priority: "high" as const,
        },
        {
          title: "Network in Art Communities",
          description: "Join local art groups, attend shows, and connect with other artists",
          priority: "medium" as const,
        },
      ],
    };

    const jobKey = dreamJob.toLowerCase();
    const newRecommendations = jobRecommendations[jobKey as keyof typeof jobRecommendations] || recommendations;
    setRecommendations(newRecommendations);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      if (questionCount < questions.length) {
        // Ask the next question
        const nextQuestion = questions[questionCount];
        const assistantMessage: Message = {
          role: "assistant",
          content: nextQuestion,
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setQuestionCount(prev => prev + 1);
        setIsTyping(false);
      } else {
        // All 6 questions answered, show loading screen
        const assistantMessage: Message = {
          role: "assistant",
          content: "Thank you for answering all the questions! I'm now analyzing your responses to generate personalized career recommendations...",
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setIsGeneratingResults(true);
        setShowRecommendations(true);
        
        // Show loading for 3 seconds, then show popup
        setTimeout(() => {
          setIsGeneratingResults(false);
          setShowRecommendationsPopup(true);
        }, 3000);
        
        setIsTyping(false);
      }
    }, 1500);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-secondary text-secondary";
      case "medium":
        return "border-primary text-primary";
      default:
        return "border-muted-foreground text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(120,119,198,0.15),transparent_50%)]" />

      <div className="relative z-10 container mx-auto px-4 py-8 h-screen flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/mindmap", { state: { dreamJob } })}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold gradient-text flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                Time Travel Ally
              </h1>
              <p className="text-sm text-muted-foreground">Your AI career guide for {dreamJob}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
          {/* Chat area */}
          <Card className="lg:col-span-2 bg-card/50 backdrop-blur-lg border-border/50 flex flex-col min-h-0">
            <ScrollArea className="flex-1 p-6 min-h-0">
              <div className="space-y-4 pr-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-lg ${
                        message.role === "user"
                          ? "bg-gradient-to-r from-primary to-accent text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-muted text-foreground p-4 rounded-lg">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 bg-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 bg-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Input area */}
            <div className="p-4 border-t border-border/50 flex-shrink-0">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Answer the question..."
                  className="flex-1 bg-background/50"
                />
                <Button onClick={handleSend} variant="hero" size="icon">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Loading screen - show when generating results */}
          {isGeneratingResults && (
            <Card className="bg-card/50 backdrop-blur-lg border-border/50 p-6">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">Generating Results...</h2>
                <p className="text-sm text-muted-foreground">
                  Analyzing your responses to create personalized career recommendations
                </p>
              </div>
            </Card>
          )}

          {/* Recommendations button - only show after loading */}
          {showRecommendations && !isGeneratingResults && (
            <Card className="bg-card/50 backdrop-blur-lg border-border/50 p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-secondary" />
                <h2 className="text-xl font-bold text-foreground">Career Assessment Complete!</h2>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-6">
                  Your personalized career recommendations are ready!
                </p>
                <Button
                  onClick={() => setShowRecommendationsPopup(true)}
                  variant="hero"
                  className="w-full"
                >
                  View Recommendations
                </Button>
              </div>
            </Card>
          )}

          {/* Question progress - show during questioning phase */}
          {!showRecommendations && (
            <Card className="bg-card/50 backdrop-blur-lg border-border/50 p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold text-foreground">Career Assessment</h2>
              </div>
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">
                    Question {questionCount} of {questions.length}
                  </p>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(questionCount / questions.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    Answer all {questions.length} questions to get your personalized career recommendations!
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Recommendations Popup */}
      <Dialog open={showRecommendationsPopup} onOpenChange={setShowRecommendationsPopup}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center mb-6">
              Your Career Recommendations
            </DialogTitle>
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowRecommendationsPopup(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendations.map((rec, index) => (
              <Card
                key={index}
                className={`p-6 bg-background/50 border-l-4 ${getPriorityColor(rec.priority)} hover:shadow-[var(--shadow-glow)] transition-all`}
              >
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold text-lg mx-auto mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{rec.title}</h3>
                  <p className="text-sm text-muted-foreground mb-6">{rec.description}</p>
                  
                  {index === 0 && (
                    <Button
                      onClick={() => {
                        setShowRecommendationsPopup(false);
                        navigate("/mindmap", { state: { dreamJob: rec.title, selectedCharacter } });
                      }}
                      variant="hero"
                      className="w-full"
                    >
                      Explore {rec.title} Career
                    </Button>
                  )}
                  
                  {index !== 0 && (
                    <Button
                      variant="outline"
                      className="w-full"
                      disabled
                    >
                      Coming Soon
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
          
          <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border/30">
            <p className="text-xs text-muted-foreground text-center">
              💡 These recommendations are generated based on your answers to the 6 questions
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Chatbot;
