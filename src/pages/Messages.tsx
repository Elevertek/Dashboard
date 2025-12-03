import { useState, useRef, useEffect } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Send } from 'lucide-react';

interface Message {
  id: number;
  sender: 'user' | 'other';
  text: string;
  time: string;
}

const Messages = () => {
  const conversations = [
    { id: 1, name: 'John Smith', lastMessage: 'Thanks for the feedback!', time: '2m ago', unread: 0 },
    { id: 2, name: 'Emma Johnson', lastMessage: 'When is the next quiz?', time: '15m ago', unread: 2 },
    { id: 3, name: 'Michael Brown', lastMessage: 'I need help with lesson 5', time: '1h ago', unread: 1 },
    { id: 4, name: 'Sarah Davis', lastMessage: 'Great course!', time: '2h ago', unread: 0 },
  ];

  const [selectedConversation, setSelectedConversation] = useState(conversations[1]);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'other', text: 'When is the next quiz scheduled?', time: '15m ago' },
    { id: 2, sender: 'user', text: 'The quiz is scheduled for next Monday. Make sure to review chapters 4 and 5.', time: 'Just now' },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: messages.length + 1,
      sender: 'user',
      text: newMessage,
      time: 'Just now',
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Messages
          </h1>
          <p className="text-muted-foreground mt-1">Communicate with students and instructors</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          <Card className="p-4 lg:col-span-1 overflow-y-auto">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search messages..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              {filteredConversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`p-3 hover:bg-accent rounded-lg cursor-pointer transition-colors ${selectedConversation.id === conv.id ? 'bg-accent' : ''
                    }`}
                  onClick={() => setSelectedConversation(conv)}
                >
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-white">
                        {conv.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium truncate">{conv.name}</p>
                        {conv.unread > 0 && (
                          <Badge className="bg-primary">{conv.unread}</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                      <p className="text-xs text-muted-foreground mt-1">{conv.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 lg:col-span-2 flex flex-col">
            <div className="flex items-center gap-3 pb-4 border-b mb-4">
              <Avatar>
                <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-white">
                  {selectedConversation.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{selectedConversation.name}</p>
                <p className="text-sm text-muted-foreground">Active now</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : ''}`}>
                  {message.sender === 'other' && (
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-white text-sm">
                        {selectedConversation.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`${message.sender === 'user' ? 'bg-gradient-to-r from-primary to-secondary text-white' : 'bg-accent'} p-3 rounded-lg max-w-xs`}>
                    <p className={`text-sm ${message.sender === 'user' ? 'text-white' : ''}`}>{message.text}</p>
                    <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-white/80' : 'text-muted-foreground'}`}>{message.time}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Type your message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <Button
                onClick={handleSendMessage}
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                disabled={!newMessage.trim()}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Messages;
