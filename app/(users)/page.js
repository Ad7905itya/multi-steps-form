import Forms from "@/components/Forms";
import NavbarSlide from "@/components/NavbarSlide";

export const metadata = {
  title: "Multi Steps Form",
};

export default function Home() {
  return (
    <main className="min-h-screen flex justify-center items-center">
      <section className="bg-white flex justify-between rounded-xl shadow-2xl min-h-[500px]">
        <NavbarSlide />
        <Forms /> 
      </section>
    </main>
  );
}
