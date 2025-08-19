import { unstable_noStore } from 'next/cache';

import Messages from '@/components/messages';
import { getMessages } from '@/lib/messages';

// export const revalidate = 5; // to keep caching for 5 seconds
// export const dynamic = 'force-dynamic'; // to disable caching completely

export default async function MessagesPage() {
  // unstable_noStore(); // do disable caching completely

  // Getting messages with external APIs
  // const response = await fetch('http://localhost:8080/messages', {
  //   next: { tags: ['msg'] },
  // });
  // const messages = await response.json();

  // Getting messages from a database
  const messages = await getMessages();

  if (!messages || messages.length === 0) {
    return <p>No messages found</p>;
  }

  return <Messages messages={messages} />;
}
