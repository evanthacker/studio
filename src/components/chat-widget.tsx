"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, MessageSquare, Send, User, X } from "lucide-react";
import { PopoverClose } from "@radix-ui/react-popover";

type Message = {
  id: number;
  text: string;
  sender: "user" | "bot";
};

const WEBHOOK_URL =
  "https://evant.app.n8n.cloud/webhook/4091fa09-fb9a-4039-9411-7104d213f601/chat";

export default function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hi 👋, how can we help?", sender: "bot" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [chatId, setChatId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaViewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let storedChatId = sessionStorage.getItem("chatId");
    if (!storedChatId) {
      storedChatId = "chat_" + Math.random().toString(36).substring(2, 11);
      sessionStorage.setItem("chatId", storedChatId);
    }
    setChatId(storedChatId);
  }, []);

  useEffect(() => {
    if (scrollAreaViewport.current) {
      scrollAreaViewport.current.scrollTo({
        top: scrollAreaViewport.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleSendMessage = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!inputValue.trim() || !chatId || isLoading) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatId: chatId,
          message: inputValue,
          route: "general",
        }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      const botMessage: Message = {
        id: Date.now() + 1,
        text: data.output || "Sorry, I couldn't understand that.",
        sender: "bot",
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error:", error);
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: "Something went wrong. Please try again later.",
        sender: "bot",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            size="icon"
            className="rounded-full w-16 h-16 shadow-lg hover:scale-110 transition-transform duration-300"
            aria-label="Open chat"
          >
            <MessageSquare className="w-8 h-8" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          side="top"
          align="end"
          className="w-80 md:w-96 h-[32rem] p-0 border-none shadow-2xl rounded-2xl"
        >
          <Card className="h-full flex flex-col rounded-2xl overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between bg-primary text-primary-foreground">
              <CardTitle className="font-headline">Chat</CardTitle>
              <PopoverClose asChild>
                 <Button variant="ghost" size="icon" className="hover:bg-primary/80 rounded-full">
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close chat</span>
                 </Button>
              </PopoverClose>
            </CardHeader>
            <CardContent className="flex-1 p-4 overflow-hidden">
              <ScrollArea className="h-full" viewportRef={scrollAreaViewport}>
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "flex items-end gap-2",
                        message.sender === "user" && "justify-end"
                      )}
                    >
                      {message.sender === "bot" && (
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-accent text-accent-foreground">
                            <Bot className="w-5 h-5" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <p
                        className={cn(
                          "max-w-[75%] rounded-2xl px-4 py-2 text-sm break-words",
                          message.sender === "user"
                            ? "bg-secondary text-secondary-foreground rounded-br-none"
                            : "bg-primary text-primary-foreground rounded-bl-none"
                        )}
                      >
                        {message.text}
                      </p>
                      {message.sender === "user" && (
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-secondary text-secondary-foreground">
                            <User className="w-5 h-5" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                   {isLoading && (
                    <div className="flex items-end gap-2">
                       <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-accent text-accent-foreground">
                            <Bot className="w-5 h-5" />
                          </AvatarFallback>
                        </Avatar>
                        <p className="max-w-[75%] rounded-2xl px-4 py-2 text-sm bg-primary text-primary-foreground rounded-bl-none animate-pulse">
                           ...
                        </p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
            <CardFooter className="p-4 border-t">
              <form
                onSubmit={handleSendMessage}
                className="flex w-full items-center space-x-2"
              >
                <Input
                  id="message"
                  placeholder="Type your message here..."
                  className="flex-1"
                  autoComplete="off"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
                />
                <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim()} aria-label="Send message">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </CardFooter>
          </Card>
        </PopoverContent>
      </Popover>
    </div>
  );
}
