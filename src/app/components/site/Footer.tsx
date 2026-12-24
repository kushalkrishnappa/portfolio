import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="wrap">
      <p className="list"><span>{profile.name}</span></p>
    </footer>
  );
}
