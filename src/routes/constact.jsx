import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  component: Contact,
});

function Contact() {
  return (
    <div>
      <h1>Hello world from the contact</h1>
      <div>
        <p>This is the contact page.</p>
      </div>
    </div>
  );
}
