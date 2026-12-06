import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

interface MedicalHubPageProps {
  onNavigate: (pageId: string) => void;
}

const MEDICAL_MODULES = [
  {
    id: 'eyesight',
    title: 'Eyesight & LASIK Standards',
    summary: 'Uncorrected/corrected acuity, myopia/hypermetropia diopter limits, CP-I/II/III colour perception, and LASIK eligibility.',
  },
  {
    id: 'knock-knees',
    title: 'Knock Knees (Genu Valgum)',
    summary: 'Understand the 5 cm inter-malleolar medical board rule, home mirror alignment check, and glute-medius corrective drills.',
  },
  {
    id: 'flat-feet',
    title: 'Flat Feet (Pes Planus)',
    summary: 'Distinguish flexible arches from rigid flat feet using the wet-footprint test and intrinsic arch strengthening routines.',
  },
  {
    id: 'fitness',
    title: 'Fitness Plans & Height-Weight Chart',
    summary: 'Army Male (<20, 20–30 yrs) & Female height-weight tables paired with progressive 2.4 km running and calisthenics plans.',
  },
];

export const MedicalHubPage: React.FC<MedicalHubPageProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <div>
      <PageHeader
        category="Medical & Physical"
        title="Medical Guidance Centre"
        description="Screen yourself early against Armed Forces Special Medical Board (SMB) & Appeal Medical Board (AMB) criteria so preventable issues never derail your SSB recommendation."
        meta={['SMB · AMB · RMB', 'Army · Navy · Air Force']}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MEDICAL_MODULES.map((mod) => (
            <a
              key={mod.id}
              href={`/${mod.id}.html`}
              onClick={(e) => go(e, mod.id)}
              className="group bg-[#0A121F] hover:bg-[#101B2D] border border-slate-800 rounded-lg p-6 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2">
                <h2 className="text-2xl font-display font-bold text-white group-hover:text-[#D4AF37]">
                  {mod.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">{mod.summary}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37]">
                <span>Open Medical Guide</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>

        <section className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-5">
          <h2 className="text-2xl font-display font-bold text-white">
            Understanding SMB, AMB &amp; Common Temporary Rejections (TR)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm text-slate-300">
            <div className="bg-[#101B2D]/60 border border-slate-800 rounded p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#D4AF37]">01. Special Medical Board (SMB)</p>
              <p className="leading-relaxed">
                5–7 day comprehensive check-up immediately after SSB recommendation covering ENT,
                ophthalmology, orthopaedics, surgery, dental, ECG, chest X-ray, and blood/urine panels.
              </p>
            </div>
            <div className="bg-[#101B2D]/60 border border-slate-800 rounded p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#D4AF37]">02. Appeal Medical Board (AMB)</p>
              <p className="leading-relaxed">
                Candidates given Temporary Rejection (TR) — commonly for overweight, ear wax, mild
                DNS, or elevated blood pressure — receive 42 days to remediate and appear before AMB.
              </p>
            </div>
            <div className="bg-[#101B2D]/60 border border-slate-800 rounded p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#D4AF37]">03. Pre-Exam Self-Check Habits</p>
              <p className="leading-relaxed">
                Clear ear wax safely via an ENT specialist, maintain ≥ 14 healthy dental points, stay
                within height-weight limits, and avoid unverified tattoos outside permitted inner-forearm zones.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
