import { site } from "@/lib/content";
const links = [["#do", "What we do"], ["#work", "Work"], ["#process", "Process"], ["#contact", "Hire us"]];
export default function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 flex justify-between items-center px-[4vw] py-[18px] z-[80] mix-blend-difference">
      <a href="#hero" className="font-extrabold text-[22px] tracking-[-.04em]">5big<b className="text-lime">bits</b></a>
      <ul className="mono flex gap-7 list-none">
        {links.map(([h, l], i) => (
          <li key={h} className={i < links.length - 1 ? "hidden sm:block" : ""}><a className="navlink relative" href={h}>{l}</a></li>
        ))}
      </ul>
    </nav>
  );
}
