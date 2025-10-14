# **App Name**: Chatty

## Core Features:

- Chat Widget UI: Displays a chat widget that users can interact with, rendered at the bottom right of the page.
- Open/Close Chat: Allows users to open and close the chat interface by clicking on a chat bubble icon.
- Send Messages: Enables users to send text messages through the chat widget.
- Receive Messages via Webhook: Handles incoming messages from the specified n8n webhook URL (https://evant.app.n8n.cloud/webhook/4091fa09-fb9a-4039-9411-7104d213f601/chat) and displays them in the chat.
- Persistent Chat ID: Uses session storage to maintain a unique chat ID for each user session, enabling persistent conversations. This will serve as a tool to make conversation handling much easier in the backend.

## Style Guidelines:

- Primary color: Purple (#9B51E0). Chosen for its association with communication and modernity.
- Background color: Very light purple (#F4F0F9). It is of the same hue as the primary color but desaturated and light to provide a gentle backdrop.
- Accent color: Blue (#519DE0). A cooler complement that adds contrast and is reminiscent of calm and conversation.
- Font: 'Inter', a grotesque-style sans-serif for both headlines and body text.
- Simple, outlined icons for the chat bubble and close button.
- Chat widget anchored to the bottom right corner of the screen with a clean, modern design.
- Subtle fade-in and fade-out animations when opening and closing the chat widget.