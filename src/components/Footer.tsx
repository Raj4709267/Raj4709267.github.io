import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="pb-10">
      <div className="container-x">
        <div className="flex flex-col gap-2 border-t border-line pt-8 text-sm text-faint sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Built with Next.js and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
