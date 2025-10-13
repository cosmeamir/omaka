"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Container } from "@/components/container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    await signIn("email", { email, callbackUrl: "/admin" });
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <Header />
      <main className="flex-1 py-20">
        <Container className="max-w-md space-y-6">
          <h1 className="text-3xl font-semibold text-slate-100">Entrar</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="email@exemplo.com"
              required
            />
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "A enviar magic link..." : "Entrar com email"}
            </Button>
          </form>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
