import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/new-contact")({
  component: Contact,
});

function Contact() {
  return (
    <div>
      <h1>Hello world from the new contact</h1>
      <div>
        <p>This is the new contact page.</p>
      </div>
    </div>
  );
}
