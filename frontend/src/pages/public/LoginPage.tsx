import { ArrowLeft, LockKeyhole, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
export function LoginPage() {
  const navigate = useNavigate();
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-6 py-16">
      <Card className="w-full rounded-4xl p-8 shadow-xl">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-slate-500"
        >
          <ArrowLeft size={16} />
          Back home
        </Link>
        <div className="mb-8 grid size-12 place-items-center rounded-2xl bg-slate-950 text-amber-300">
          <Sparkles size={20} />
        </div>
        <h1 className="text-3xl font-black">Welcome back.</h1>
        <p className="mt-2 text-slate-500">
          Sign in to your Talvora workspace.
        </p>
        <form
          className="mt-8 grid gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/app");
          }}
        >
          <label className="grid gap-2 text-sm font-bold">
            Work email
            <Input required type="email" placeholder="you@company.com" />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Password
            <Input required type="password" placeholder="••••••••••••" />
          </label>
          <Button type="submit" size="lg">
            Sign in <LockKeyhole size={16} />
          </Button>
        </form>
        <p className="mt-6 text-center text-xs text-slate-400">
          Demo mode: any valid email and password will continue.
        </p>
      </Card>
    </main>
  );
}
