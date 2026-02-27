import KnowledgeBase from './components/KnowledgeBase';

export default function Home() {
  return (
    <main>
      <h1>Exchange AI KB</h1>
      <p>
        Full-stack Exchange Online troubleshooting portal with MDX content, API endpoints,
        and vector-ingestion artifacts.
      </p>
      <KnowledgeBase />
    </main>
  );
}
