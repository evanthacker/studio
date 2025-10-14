import ChatWidget from "@/components/chat-widget";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-24 relative">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl font-headline">
          Welcome to Chatty
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          This is a demo page. The chat widget is in the bottom right corner.
        </p>
      </div>
      <ChatWidget />
    </main>
  );
}
