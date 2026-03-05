import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Anchor, Wrench, Waves, Lightbulb, ShipWheel, MapPin, Phone } from "lucide-react";

export default function ClearWaterMarineSite() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* HEADER */}
      <header className="bg-blue-900 text-white p-6 shadow">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Clear Water Marine Co Logo"
              className="h-12 w-auto"
              onError={(e)=>{e.currentTarget.style.display='none'}}
            />
            <h1 className="text-2xl font-bold">Clear Water Marine Co</h1>
          </div>

          <Button className="bg-white text-blue-900 flex items-center gap-2">
            <Phone size={18}/> Call For Quote
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-blue-700 text-white py-28">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Lake Dock Construction & Boat Lift Specialists
          </h2>
          <p className="text-lg mb-10">
            Custom docks, boat lifts, lighting, tiki huts, dock bars, and waterfront entertainment spaces designed for freshwater lake homes.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <Button size="lg" className="bg-white text-blue-900">Free Estimate</Button>
            <Button size="lg" variant="outline" className="border-white text-white">View Our Work</Button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">

        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <Anchor className="mb-4" />
            <h3 className="font-bold text-xl mb-2">Custom Dock Construction</h3>
            <p>Designed and built to match your shoreline, boat size, and lake conditions.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <ShipWheel className="mb-4" />
            <h3 className="font-bold text-xl mb-2">Boat Lift Sales</h3>
            <p>Professional boat lift sales, installation, and maintenance.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <Wrench className="mb-4" />
            <h3 className="font-bold text-xl mb-2">Dock Repair</h3>
            <p>Decking replacement, structural repair, and full dock restorations.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <Lightbulb className="mb-4" />
            <h3 className="font-bold text-xl mb-2">Dock Lighting</h3>
            <p>LED dock lighting and underwater lighting packages.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <Waves className="mb-4" />
            <h3 className="font-bold text-xl mb-2">Seawalls</h3>
            <p>Shoreline protection and seawall repair to protect your lakefront investment.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <Anchor className="mb-4" />
            <h3 className="font-bold text-xl mb-2">Tiki Huts & Dock Bars</h3>
            <p>Entertainment-focused docks with tiki huts, shade structures, and dock bars.</p>
          </CardContent>
        </Card>

      </section>

      {/* PROJECT GALLERY */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-12">
            Recent Dock Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <img src="/project1.jpg" className="h-64 w-full object-cover rounded-xl" alt="Dock build" />
            <img src="/project2.jpg" className="h-64 w-full object-cover rounded-xl" alt="Boat lift" />
            <img src="/project3.jpg" className="h-64 w-full object-cover rounded-xl" alt="Dock lighting" />
          </div>

        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-3xl font-bold mb-6">
            Serving Freshwater Lakes
          </h2>

          <p className="mb-6">
            We build and repair docks for lakefront homes and communities.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-lg">
            <span className="flex items-center gap-2"><MapPin size={18}/> Lake Conroe</span>
            <span className="flex items-center gap-2"><MapPin size={18}/> Lake Livingston</span>
            <span className="flex items-center gap-2"><MapPin size={18}/> Lake Houston</span>
            <span className="flex items-center gap-2"><MapPin size={18}/> Lake Travis</span>
          </div>

        </div>
      </section>

      {/* QUOTE FORM */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-3xl font-bold mb-6">
            Request a Free Estimate
          </h2>

          <p className="mb-10">
            Tell us about your dock, boat lift, or waterfront project.
          </p>

          <form className="grid md:grid-cols-2 gap-4 bg-white text-slate-800 p-8 rounded-2xl shadow">
            <input className="p-3 border rounded" placeholder="Full Name" />
            <input className="p-3 border rounded" placeholder="Phone" />
            <input className="p-3 border rounded md:col-span-2" placeholder="Email" />
            <input className="p-3 border rounded md:col-span-2" placeholder="Project Location / Lake" />

            <textarea
              className="p-3 border rounded md:col-span-2"
              rows="4"
              placeholder="Describe your dock or boat lift project"
            />

            <button className="bg-blue-900 text-white p-3 rounded md:col-span-2 font-semibold">
              Submit Request
            </button>
          </form>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-white text-center p-6">
        <p>
          © {new Date().getFullYear()} Clear Water Marine Co — Dock Construction | Boat Lifts | Dock Lighting | Seawalls
        </p>
      </footer>

    </div>
  );
}
