import { Link } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";

export default function NotFoundPage() {
  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Missing"
        title="This route fell out of the habit loop."
        description="The page you’re looking for does not exist in this local app shell."
      />
      <Card className="space-y-4">
        <p className="text-sm leading-6 text-muted">
          Head back to the dashboard and keep the streak alive.
        </p>
        <Link to="/">
          <Button>Back to Dashboard</Button>
        </Link>
      </Card>
    </section>
  );
}
